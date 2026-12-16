# 지도 기하 데이터 생성

`src/data/geo.json`(육지, 호수, 강, 13주 경계, 222년 세력권)을 만든다. 주 경계를 바꾸려면 `geo_data.py`의 시드를 고친 뒤 다시 생성한다.

```bash
pip install shapely scipy numpy

mkdir -p .natural-earth && cd .natural-earth
BASE=https://raw.githubusercontent.com/martynafford/natural-earth-geojson/master
curl -LO $BASE/50m/physical/ne_50m_land.json
curl -LO $BASE/10m/physical/ne_10m_lakes.json
curl -LO $BASE/10m/physical/ne_10m_rivers_lake_centerlines.json
cd ..

npm run geo:build
```

`geo_data.py`의 `SEEDS`는 `(경도, 위도, 주, 222년 세력)` 목록이다. 주가 `out`이면 한(漢) 바깥, 세력이 `none`이면 222년에 어느 나라에도 속하지 않은 땅이다.
