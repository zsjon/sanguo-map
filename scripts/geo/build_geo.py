"""Natural Earth 데이터 + 군 치소 시드로 지도 기하 데이터(src/data/geo.json)를 만든다.

사용법: python3 scripts/geo/build_geo.py <natural-earth-dir> src/data/geo.json
필요 파일: ne_50m_land.json, ne_10m_lakes.json, ne_10m_rivers_lake_centerlines.json
"""
import json
import math
import os
import sys

import numpy as np
import shapely
import shapely.affinity
import shapely.ops
from scipy.spatial import cKDTree
from shapely.geometry import LineString, Polygon, box, shape
from shapely.ops import unary_union

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geo_data import SEEDS, WARLORD_YEARS, warlord  # noqa: E402

SRC, OUT = sys.argv[1], sys.argv[2]
OUT_WARLORDS = sys.argv[3] if len(sys.argv) > 3 else None
LON0, LON1, LAT0, LAT1 = 90.0, 142.0, 15.0, 46.0
K, CF = 40.0, math.cos(math.radians(31))
W, H = round((LON1 - LON0) * CF * K), round((LAT1 - LAT0) * K)
BB = box(LON0, LAT0, LON1, LAT1)


def pj(lon, lat):
    return round((lon - LON0) * CF * K, 1), round((LAT1 - lat) * K, 1)


def ring_d(coords, close=True):
    out, last = [], None
    for p in (pj(*c[:2]) for c in coords):
        if p != last:
            out.append(p)
            last = p
    if len(out) < 2:
        return ""
    return "M" + " ".join(f"{x:g},{y:g}" for x, y in out) + ("Z" if close else "")


def geom_d(g):
    if g.is_empty:
        return ""
    if isinstance(g, Polygon):
        return "".join(ring_d(r.coords) for r in [g.exterior, *g.interiors])
    if isinstance(g, LineString):
        return ring_d(g.coords, False)
    if hasattr(g, "geoms"):
        return "".join(geom_d(x) for x in g.geoms)
    return ""


def load(name):
    with open(os.path.join(SRC, name)) as f:
        return json.load(f)["features"]


land = unary_union([shape(f["geometry"]) for f in load("ne_50m_land.json")]).intersection(BB).simplify(0.02)

# 홍택호·고우호 등은 후대에 생긴 호수라 제외
SKIP_LAKES = {"Hongze Hu", "Gaoyou Hu", "Luoma Hu"}
lakes = []
for f in load("ne_10m_lakes.json"):
    g, nm = f["geometry"], f["properties"].get("name") or ""
    if not g or "Shuiku" in nm or "Reservoir" in nm or nm in SKIP_LAKES:
        continue
    s = shape(g)
    if s.intersects(BB) and (f["properties"].get("scalerank") or 9) <= 7 and s.area > 0.01:
        lakes.append(s.intersection(BB).simplify(0.01))

rivers = {1: [], 2: [], 3: []}
for f in load("ne_10m_rivers_lake_centerlines.json"):
    g = f["geometry"]
    if not g:
        continue
    sr = f["properties"].get("scalerank") or 9
    nm = f["properties"].get("name") or ""
    s = shape(g)
    if not s.intersects(BB) or sr > 9 or (nm == "" and sr > 7):
        continue
    s = s.intersection(BB).simplify(0.015)
    tier = 1 if nm in ("Yangtze", "Chang Jiang", "Huang", "Jinsha") else (2 if sr <= 7 or nm in ("Wei", "Han") else 3)
    rivers[tier].append(s)

# 시드 최근접 분할. 경계가 직선이 되지 않도록 좌표를 사인 노이즈로 살짝 비튼다.
RES = 0.05
xs = np.arange(LON0, LON1 + RES, RES)
ys = np.arange(LAT0, LAT1 + RES, RES)
gx, gy = np.meshgrid(xs, ys)


def noise(x, y, ph):
    return (0.22 * np.sin(0.9 * x + 1.3 * y + ph) + 0.14 * np.sin(2.1 * x - 1.7 * y + 2 * ph)
            + 0.08 * np.sin(4.7 * x + 3.9 * y + 3 * ph) + 0.05 * np.sin(-6.3 * x + 7.1 * y + ph))


wx, wy = gx + noise(gx, gy, 0.7), gy + noise(gy, gx, 2.3)
seed_xy = np.array([(s[0], s[1]) for s in SEEDS])
_, idx = cKDTree(seed_xy * [CF, 1]).query(np.c_[wx.ravel() * CF, wy.ravel()])
lab = idx.reshape(gx.shape)

boxes = {i: [] for i in range(len(SEEDS))}
for r in range(lab.shape[0]):
    row, start = lab[r], 0
    for c in range(1, len(row) + 1):
        if c == len(row) or row[c] != row[start]:
            boxes[row[start]].append(box(start, r, c, r + 1))
            start = c
to_lonlat = [RES, 0, 0, RES, LON0 - RES / 2, LAT0 - RES / 2]
cells = [shapely.affinity.affine_transform(unary_union(b), to_lonlat) if b else Polygon() for b in boxes.values()]
cells = list(shapely.coverage_simplify(np.array(cells, dtype=object), 0.07))


def grouped(col):
    groups = {}
    for i, s in enumerate(SEEDS):
        if s[col] not in ("out", "none"):
            groups.setdefault(s[col], []).append(cells[i])
    return {k: unary_union(v).intersection(land) for k, v in groups.items()}


prov = grouped(2)
out = {
    "projection": {"lon0": LON0, "lat1": LAT1, "scale": K, "cosLat": round(CF, 6)},
    "width": W,
    "height": H,
    "land": geom_d(land),
    "lakes": geom_d(unary_union(lakes)),
    "rivers": {"major": geom_d(unary_union(rivers[1])), "medium": geom_d(unary_union(rivers[2])),
               "minor": geom_d(unary_union(rivers[3]))},
    "han": geom_d(unary_union(list(prov.values()))),
    "provinces": {k: geom_d(g) for k, g in prov.items()},
    "factions222": {k: geom_d(g) for k, g in grouped(3).items()},
}
with open(OUT, "w") as f:
    json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
print(f"{OUT}: {W}x{H}, {os.path.getsize(OUT) // 1024} KB")


def label_point(g):
    """가장 큰 조각 안쪽에서 경계와 가장 먼 점 (투영 좌표)"""
    part = max(getattr(g, "geoms", [g]), key=lambda x: x.area)
    p = shapely.ops.polylabel(part, tolerance=0.05)
    return [round(v, 1) for v in pj(p.x, p.y)]


if OUT_WARLORDS:
    warlords = {}
    for year in WARLORD_YEARS:
        groups = {}
        for i, s in enumerate(SEEDS):
            owner = warlord(year, *s)
            if owner:
                groups.setdefault(owner, []).append(cells[i])
        shapes = {k: unary_union(v).intersection(land) for k, v in groups.items()}
        warlords[year] = {
            "areas": {k: geom_d(g) for k, g in shapes.items()},
            "labels": {k: label_point(g) for k, g in shapes.items() if k not in ("han", "none")},
        }
    with open(OUT_WARLORDS, "w") as f:
        json.dump(warlords, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{OUT_WARLORDS}: {os.path.getsize(OUT_WARLORDS) // 1024} KB")
