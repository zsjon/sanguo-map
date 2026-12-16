# 후한 말(189년경) 13주 군국 치소 — 경계 추정용 시드 (lon, lat, 주, 222년 세력)
SEEDS = [
    # 사례
    (112.63, 34.73, "sili", "wei"), (108.88, 34.31, "sili", "wei"), (110.87, 34.52, "sili", "wei"),
    (113.13, 35.07, "sili", "wei"), (111.10, 35.10, "sili", "wei"), (109.10, 34.55, "sili", "wei"),
    (108.45, 34.30, "sili", "wei"), (111.50, 36.10, "sili", "wei"),
    # 예주
    (115.78, 33.85, "yu", "wei"), (113.90, 34.05, "yu", "wei"), (114.62, 32.96, "yu", "wei"),
    (113.47, 34.15, "yu", "wei"), (115.65, 34.40, "yu", "wei"), (114.88, 33.73, "yu", "wei"),
    (116.80, 33.95, "yu", "wei"), (117.00, 35.60, "yu", "wei"), (113.70, 33.10, "yu", "wei"),
    # 기주
    (114.35, 36.33, "ji", "wei"), (114.90, 37.60, "ji", "wei"), (114.52, 37.77, "ji", "wei"),
    (115.00, 38.50, "ji", "wei"), (116.70, 38.04, "ji", "wei"), (116.17, 38.40, "ji", "wei"),
    (115.70, 37.05, "ji", "wei"), (115.57, 37.73, "ji", "wei"), (114.48, 36.60, "ji", "wei"),
    (117.30, 38.30, "ji", "wei"),
    # 연주
    (115.03, 35.71, "yan", "wei"), (114.50, 34.75, "yan", "wei"), (116.20, 35.20, "yan", "wei"),
    (115.57, 35.07, "yan", "wei"), (117.17, 36.20, "yan", "wei"), (116.60, 35.42, "yan", "wei"),
    (116.40, 35.90, "yan", "wei"), (116.68, 36.30, "yan", "wei"),
    # 서주
    (117.95, 34.13, "xu", "wei"), (117.18, 34.26, "xu", "wei"), (118.35, 34.60, "xu", "wei"),
    (118.35, 35.10, "xu", "wei"), (119.42, 32.40, "xu", "wei"), (119.80, 33.50, "xu", "wei"),
    (118.90, 33.60, "xu", "wei"),
    # 청주
    (118.30, 36.85, "qing", "wei"), (118.75, 36.75, "qing", "wei"), (120.50, 37.63, "qing", "wei"),
    (116.43, 37.17, "qing", "wei"), (118.00, 37.15, "qing", "wei"), (117.35, 36.72, "qing", "wei"),
    (121.70, 37.20, "qing", "wei"), (119.75, 36.38, "qing", "wei"),
    # 형주
    (112.14, 32.02, "jing", "wei"), (112.53, 33.00, "jing", "wei"), (112.36, 32.52, "jing", "wei"),
    (113.50, 31.60, "jing", "wei"),
    (112.19, 30.35, "jing", "wu"), (114.80, 30.85, "jing", "wu"), (112.98, 28.20, "jing", "wu"),
    (111.69, 29.03, "jing", "wu"), (111.60, 26.42, "jing", "wu"), (113.02, 25.78, "jing", "wu"),
    (111.30, 30.70, "jing", "wu"), (110.00, 28.20, "jing", "wu"), (110.20, 26.00, "jing", "wu"),
    (113.60, 27.00, "jing", "wu"),
    # 양주(揚州)
    (116.78, 32.57, "yang", "wei"), (117.27, 31.86, "yang", "wei"),
    (117.00, 31.10, "yang", "wu"), (118.78, 32.05, "yang", "wu"), (120.62, 31.30, "yang", "wu"),
    (120.58, 30.00, "yang", "wu"), (118.75, 30.95, "yang", "wu"), (115.90, 28.68, "yang", "wu"),
    (116.67, 29.00, "yang", "wu"), (115.00, 27.10, "yang", "wu"), (114.93, 25.85, "yang", "wu"),
    (118.30, 27.00, "yang", "wu"), (119.30, 26.08, "yang", "wu"), (121.15, 28.85, "yang", "wu"),
    (119.00, 29.60, "yang", "wu"), (117.30, 25.10, "yang", "wu"),
    # 익주
    (104.07, 30.66, "yi", "shu"), (107.03, 33.07, "yi", "shu"), (106.55, 29.56, "yi", "shu"),
    (104.40, 31.00, "yi", "shu"), (103.83, 30.40, "yi", "shu"), (105.17, 31.63, "yi", "shu"),
    (109.50, 31.05, "yi", "shu"), (106.00, 31.58, "yi", "shu"), (107.39, 29.70, "yi", "shu"),
    (103.00, 30.00, "yi", "shu"), (103.60, 31.70, "yi", "shu"), (102.25, 27.90, "yi", "shu"),
    (103.72, 27.33, "yi", "shu"), (102.60, 24.70, "yi", "shu"), (99.17, 25.12, "yi", "shu"),
    (107.40, 26.60, "yi", "shu"), (104.50, 24.00, "yi", "shu"), (103.80, 25.50, "yi", "shu"),
    (105.80, 25.20, "yi", "shu"), (100.50, 25.60, "yi", "shu"), (108.40, 31.80, "yi", "shu"),
    (110.23, 32.23, "yi", "wei"), (110.73, 32.05, "yi", "wei"), (109.00, 32.70, "yi", "wei"),
    # 양주(涼州)
    (102.64, 37.93, "liang", "wei"), (100.45, 38.93, "liang", "wei"), (98.50, 39.73, "liang", "wei"),
    (94.66, 40.14, "liang", "wei"), (103.80, 36.05, "liang", "wei"), (103.85, 35.37, "liang", "wei"),
    (105.25, 34.75, "liang", "wei"), (105.73, 33.73, "liang", "wei"), (107.60, 35.50, "liang", "wei"),
    (101.77, 36.62, "liang", "wei"), (106.20, 36.00, "liang", "wei"), (96.50, 40.30, "liang", "wei"),
    # 병주
    (112.53, 37.87, "bing", "wei"), (112.88, 36.10, "bing", "wei"), (111.14, 37.52, "bing", "wei"),
    (112.70, 39.00, "bing", "wei"), (109.80, 37.90, "bing", "wei"), (113.40, 38.30, "bing", "wei"),
    (107.00, 40.50, "bing", "none"), (109.90, 40.65, "bing", "none"), (111.40, 40.30, "bing", "none"),
    (112.40, 40.00, "bing", "none"), (108.40, 39.20, "bing", "none"),
    # 유주
    (115.97, 39.49, "you", "wei"), (116.38, 39.90, "you", "wei"), (113.75, 40.36, "you", "wei"),
    (115.60, 40.40, "you", "wei"), (116.85, 40.37, "you", "wei"), (118.00, 39.95, "you", "wei"),
    (120.50, 40.80, "you", "wei"), (121.10, 41.50, "you", "gs"), (123.17, 41.27, "you", "gs"),
    (123.90, 41.85, "you", "gs"), (125.75, 39.03, "you", "gs"), (125.90, 38.40, "you", "gs"),
    (122.00, 39.60, "you", "gs"),
    # 교주
    (113.26, 23.13, "jiao", "wu"), (111.30, 23.48, "jiao", "wu"), (109.60, 23.10, "jiao", "wu"),
    (109.20, 21.65, "jiao", "wu"), (106.00, 21.08, "jiao", "wu"), (105.77, 19.80, "jiao", "wu"),
    (107.20, 16.70, "jiao", "wu"), (115.25, 24.10, "jiao", "wu"), (110.50, 19.50, "jiao", "wu"),
    (106.80, 22.50, "jiao", "wu"), (108.30, 24.60, "jiao", "wu"),
    # 한(漢) 바깥
    (97.0, 37.2, "out", "none"), (96.5, 34.5, "out", "none"), (99.5, 34.0, "out", "none"),
    (100.8, 32.3, "out", "none"), (99.0, 30.3, "out", "none"), (95.5, 30.0, "out", "none"),
    (100.5, 40.9, "out", "none"), (103.0, 40.0, "out", "none"), (97.0, 41.8, "out", "none"),
    (104.5, 41.8, "out", "none"), (108.0, 42.4, "out", "none"), (112.0, 42.3, "out", "none"),
    (116.0, 42.4, "out", "none"), (119.5, 43.0, "out", "none"), (122.5, 43.3, "out", "none"),
    (126.8, 42.8, "out", "none"), (126.6, 41.0, "out", "none"), (128.2, 39.0, "out", "none"),
    (127.6, 37.0, "out", "none"), (96.5, 26.5, "out", "none"), (98.0, 23.0, "out", "none"),
    (101.5, 21.3, "out", "none"), (103.8, 19.0, "out", "none"), (105.2, 16.6, "out", "none"),
    (94.5, 23.5, "out", "none"), (93.5, 27.5, "out", "none"), (102.0, 34.5, "out", "none"),
    (105.0, 39.3, "out", "none"), (121.0, 23.7, "out", "none"),
]


# 군웅할거 시점별 세력. 각 군 치소 시드의 주인을 연도별로 정한다.
# 군웅할거 모드는 앞의 다섯 시점만, 연표 모드는 전부 쓴다
WARLORD_YEARS = [184, 189, 191, 194, 197, 199, 207, 209, 214, 219, 222, 238, 263, 265, 280]


def _near(lon, lat, x, y, d=0.3):
    return abs(lon - x) < d and abs(lat - y) < d


def _any(lon, lat, pts):
    return any(_near(lon, lat, x, y) for x, y in pts)


# 자주 쓰는 군 치소
NANYANG = [(112.53, 33.00), (112.36, 32.52)]
HANZHONG = [(107.03, 33.07), (110.23, 32.23), (110.73, 32.05), (109.00, 32.70)]
GUANZHONG = [(108.88, 34.31), (109.10, 34.55), (108.45, 34.30)]
HONGNONG_HEDONG = [(110.87, 34.52), (111.10, 35.10), (111.50, 36.10)]
LUOYANG, HENEI = (112.63, 34.73), (113.13, 35.07)
BEIHAI = [(118.75, 36.75), (119.75, 36.38)]
YOUBEIPING_LIAOXI = [(118.00, 39.95), (120.50, 40.80)]
DONGJUN = (115.03, 35.71)
CAO_YAN_194 = [(115.57, 35.07), (116.40, 35.90)]
RUNAN = [(114.62, 32.96), (113.70, 33.10)]
PEI = [(115.78, 33.85), (116.80, 33.95)]
JIUJIANG_LUJIANG = [(116.78, 32.57), (117.27, 31.86), (117.00, 31.10)]
HUAI_NORTH = [(116.78, 32.57), (117.27, 31.86)]
YUZHANG = [(115.90, 28.68), (116.67, 29.00), (115.00, 27.10), (114.93, 25.85)]
XU_LIUBEI_199 = [(117.95, 34.13), (117.18, 34.26), (118.35, 34.60), (118.90, 33.60)]
JING_NORTH = NANYANG + [(112.14, 32.02), (113.50, 31.60)]
JIANGLING, YIDU, JIANGXIA = (112.19, 30.35), (111.30, 30.70), (114.80, 30.85)
# 215년 상수 경계로 손권이 가져간 형주 동부 (장사·계양·강하)
JING_EAST_215 = [(112.98, 28.20), (113.02, 25.78), (113.60, 27.00), JIANGXIA]
SHANGYONG = [(110.23, 32.23), (110.73, 32.05), (109.00, 32.70)]
F222 = {"wei": "wei", "shu": "shu", "wu": "wu", "gs": "liaodong", "none": "none"}


def warlord(year, lon, lat, prov, f222):
    """해당 연도에 이 군을 차지한 세력. 'han'은 조정이 임명한 지방관이 버틴 곳, 'none'은 주인 없는 땅."""
    if prov == "out":
        return None
    if prov == "bing" and f222 == "none":
        return "none"
    pt = (lon, lat)

    # 삼국 정립 이후는 222년 세력권을 바탕으로 바꾼다
    if year >= 222:
        owner = F222[f222]
        if year >= 238 and owner == "liaodong":
            owner = "wei"
        if year >= 263 and owner == "shu":
            owner = "wei"
        if year >= 265 and owner == "wei":
            owner = "jin"
        if year >= 280 and owner == "wu":
            owner = "jin"
        return owner
    if year == 184:
        return "han"
    if year == 189:
        if prov == "sili":
            return "dongzhuo"
        if prov == "liang":
            return "xiliang"
        if prov == "yi":
            return "liuzhang"
        return "liaodong" if f222 == "gs" else "han"
    if year in (209, 214, 219):
        if f222 == "gs":
            return "liaodong"
        if prov == "yi":
            if _any(*pt, HANZHONG):
                if year == 219:
                    return "shu"
                return "zhanglu"
            return "liuzhang" if year == 209 else "shu"
        if prov == "liang":
            return "xiliang" if year == 209 else "wei"
        if prov == "jiao":
            return "han" if year == 209 else "wu"
        if prov == "yang":
            return "wei" if _any(*pt, HUAI_NORTH) else "wu"
        if prov == "jing":
            if _any(*pt, JING_NORTH):
                return "wei"
            if year == 209:
                if _near(*pt, *JIANGLING) or _near(*pt, *YIDU):
                    return "wu"
                return "shu"
            if year == 214:
                return "wu" if _near(*pt, *JIANGXIA) else "shu"
            return "wu" if _any(*pt, JING_EAST_215) else "shu"
        return "wei"
    if f222 == "gs":
        return "liaodong"
    if prov == "liang":
        return "xiliang"
    if prov == "jiao":
        return "han"
    if prov == "yi":
        return "zhanglu" if _any(lon, lat, HANZHONG) else "liuzhang"
    if year == 191:
        if prov == "sili":
            if _near(*pt, *LUOYANG):
                return "none"
            return "han" if _near(*pt, *HENEI) else "dongzhuo"
        if prov == "ji":
            return "yuanshao"
        if prov == "yan":
            return "wei" if _near(*pt, *DONGJUN) else "han"
        if prov == "xu":
            return "taoqian"
        if prov == "qing":
            return "han" if _any(*pt, BEIHAI) else "huangjin"
        if prov == "jing":
            return "yuanshu" if _any(*pt, NANYANG) else "liubiao"
        if prov == "you":
            return "gongsunzan" if _any(*pt, YOUBEIPING_LIAOXI) else "han"
        if prov == "bing":
            return "none"
        return "han"  # 예주·양주

    if year == 194:
        if prov == "sili":
            if _near(*pt, *LUOYANG):
                return "none"
            return "han" if _near(*pt, *HENEI) else "dongzhuo"
        if prov == "yu":
            if _any(*pt, RUNAN):
                return "yuanshu"
            return "shu" if _any(*pt, PEI) else "han"
        if prov == "ji":
            return "yuanshao"
        if prov == "yan":
            return "wei" if _any(*pt, CAO_YAN_194) else "lubu"
        if prov == "xu":
            return "shu"
        if prov == "qing":
            return "han" if _any(*pt, BEIHAI) else "gongsunzan"
        if prov == "jing":
            return "liubiao"
        if prov == "yang":
            return "yuanshu" if _any(*pt, JIUJIANG_LUJIANG) else "han"
        if prov == "you":
            return "gongsunzan"
        return "none"  # 병주

    if year == 197:
        if prov == "sili":
            if _any(*pt, GUANZHONG):
                return "dongzhuo"
            if _near(*pt, *LUOYANG):
                return "wei"
            return "han"
        if prov in ("yu", "yan"):
            return "wei"
        if prov in ("ji", "qing", "bing"):
            return "yuanshao"
        if prov == "xu":
            return "lubu"
        if prov == "jing":
            return "zhangxiu" if _any(*pt, NANYANG) else "liubiao"
        if prov == "yang":
            if _any(*pt, JIUJIANG_LUJIANG):
                return "yuanshu"
            return "han" if _any(*pt, YUZHANG) else "wu"
        if prov == "you":
            return "gongsunzan"

    if year == 199:
        if prov in ("sili", "yu", "yan"):
            return "wei"
        if prov in ("ji", "qing", "bing", "you"):
            return "yuanshao"
        if prov == "xu":
            return "shu" if _any(*pt, XU_LIUBEI_199) else "wei"
        if prov == "jing":
            return "wei" if _any(*pt, NANYANG) else "liubiao"
        if prov == "yang":
            return "wei" if _any(*pt, HUAI_NORTH) else "wu"

    if year == 207:
        if prov == "jing":
            return "wei" if _any(*pt, NANYANG) else "liubiao"
        if prov == "yang":
            return "wei" if _any(*pt, HUAI_NORTH) else "wu"
        return "wei"

    raise ValueError(f"{year} {prov} {lon},{lat}")
