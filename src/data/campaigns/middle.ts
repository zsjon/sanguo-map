import { ev, mv, note, T_208, T_211, T_215 } from '@/data/campaigns/helpers'
import type { Campaign } from '@/types/campaign'

export const MIDDLE_CAMPAIGNS: Campaign[] = [
  {
    id: 'changban',
    ko: '박망파와 장판 전투',
    hanja: '長坂之戰',
    period: '207 ~ 208년',
    year: 208,
    chapters: '연의 37~42회',
    place: 'changban',
    summary:
      '삼고초려 끝에 제갈량을 얻은 유비는 박망파에서 하후돈을 물리쳤다. 그러나 유표가 죽고 유종이 조조에게 항복하자, 유비는 따르는 백성 10만을 이끌고 남쪽으로 피난하다 장판에서 조조의 기병에게 따라잡혔다.',
    sides: [
      { faction: 'shu', label: '유비군' },
      { faction: 'wei', label: '조조군' },
      { faction: 'liubiao', label: '유표·유종' },
    ],
    steps: [
      {
        date: '207 ~ 208년',
        title: '삼고초려와 박망파',
        chapter: '연의 37~39회',
        summary:
          '신야의 유비는 세 번 융중을 찾아가 제갈량을 군사로 맞았다. 조조가 하후돈에게 10만을 주어 신야를 치게 하자, 제갈량은 박망파 좁은 길에 군사를 숨겨 두었다가 불을 놓아 하후돈을 크게 물리쳤다.',
        moves: [
          mv('shu', ['xinye', 'longzhong'], 'advance', '삼고초려', {
            commanders: ['liu-bei', 'guan-yu', 'zhang-fei'],
          }),
          mv('wei', ['xuchang', [113.3, 33.6], 'bowang'], 'advance', '하후돈 10만', {
            order: 1,
            size: 2,
            commanders: ['xiahou-dun', 'yu-jin', 'li-dian'],
          }),
          mv('shu', ['xinye', 'bowang'], 'raid', '제갈량의 매복', {
            order: 1,
            commanders: ['zhuge-liang', 'guan-yu', 'zhang-fei', 'zhao-yun'],
          }),
        ],
        events: [
          ev('longzhong', 'info', '융중대', 'shu'),
          ev('bowang', 'battle', '박망파 화공', 'shu', 1),
        ],
        territory: { ...T_208, jing: 'liubiao' },
        people: ['liu-bei', 'zhuge-liang', 'xu-shu', 'sima-hui', 'xiahou-dun', 'yu-jin', 'li-dian'],
        notes: [
          note(
            '제갈량의 첫 승리',
            '군사로 부임한 제갈량이 박망파에서 처음 군대를 지휘해 관우와 장비를 승복시킨다.',
            '정사의 박망 전투는 제갈량이 오기 전인 202년 무렵의 일로, 유비가 복병을 두어 하후돈과 우금을 물리쳤다. 제갈량은 관여하지 않았다.',
          ),
        ],
      },
      {
        date: '208년 8~9월',
        title: '조조의 남정과 유종의 항복',
        chapter: '연의 40~41회',
        summary:
          '하북을 평정한 조조가 대군을 이끌고 남하했다. 유표가 병으로 죽자 채모 등은 어린 유종을 세우고 싸우지도 않고 형주를 바쳤다. 유비는 신야와 번성을 버리고 양양을 지나 남쪽으로 내려갔고, 백성 10만이 그 뒤를 따랐다.',
        moves: [
          mv('wei', ['xuchang', 'wan', 'xinye'], 'advance', '조조 남정', {
            size: 3,
            commanders: ['cao-cao'],
          }),
          mv(
            'shu',
            ['xinye', 'fancheng', 'xiangyang', [111.95, 31.3]],
            'retreat',
            '유비와 피난민',
            { order: 1, size: 2, commanders: ['liu-bei'] },
          ),
        ],
        events: [ev('xiangyang', 'surrender', '유종, 조조에게 항복', 'wei', 1)],
        territory: T_208,
        people: ['cao-cao', 'liu-biao', 'liu-cong', 'cai-mao', 'kuai-yue', 'liu-bei'],
      },
      {
        date: '208년 9월',
        title: '장판파',
        chapter: '연의 41~42회',
        summary:
          '조조는 정예 기병 5천을 이끌고 하루 낮밤에 3백여 리를 달려 당양 장판에서 유비를 따라잡았다. 조운은 홀로 적진을 오가며 아두와 감부인을 구했고, 장비는 장판교 위에서 고리눈을 부릅뜨고 호통을 쳐 추격을 멈추게 했다. 유비는 한진에서 관우의 수군, 유기의 군사와 만나 하구로 물러났다.',
        moves: [
          mv('wei', ['xiangyang', [111.95, 31.3], 'changban'], 'raid', '조순 호표기 5천', {
            size: 2,
            commanders: ['cao-cao', 'cao-chun'],
          }),
          mv('shu', ['changban', [112.6, 30.7], 'xiakou'], 'retreat', '한진을 거쳐 하구로', {
            order: 1,
            commanders: ['liu-bei', 'zhang-fei'],
          }),
          mv('shu', ['xiangyang', [112.5, 31.1], [112.6, 30.7]], 'advance', '관우 수군', {
            order: 1,
            commanders: ['guan-yu'],
          }),
          mv('shu', ['xiakou', [112.7, 30.68]], 'advance', '유기 합류', {
            order: 1,
            commanders: ['liu-qi'],
          }),
        ],
        events: [
          ev('changban', 'battle', '조운 단기, 아두 구출', 'shu'),
          ev([111.95, 30.7], 'info', '장비, 장판교 일갈', 'shu'),
        ],
        people: [
          'zhao-yun',
          'zhang-fei',
          'liu-bei',
          'lady-gan',
          'lady-mi',
          'cao-cao',
          'cao-chun',
          'liu-qi',
        ],
        notes: [
          note(
            '조운과 장비',
            '조운은 조조의 장수 50여 명을 베며 아두를 품에 안고 빠져나오고, 장비는 혼자 다리 위에서 조조의 대군을 물리친다.',
            '정사 조운전은 조운이 아두를 안고 감부인을 보호해 위기를 면했다고만 한다. 장비전에는 장비가 기병 20기로 다리를 끊고 "내가 장익덕이다, 와서 죽기를 겨뤄 보자"고 외치자 아무도 다가오지 못했다는 기록이 있다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'chibi',
    ko: '적벽대전',
    hanja: '赤壁之戰',
    period: '208년',
    year: 208,
    chapters: '연의 43~50회',
    place: 'chibi',
    summary:
      '형주를 손에 넣은 조조가 강동까지 삼키려 하자, 손권과 유비가 손을 잡았다. 주유가 이끈 3만의 군사가 황개의 화공으로 조조의 대함대를 불태웠고, 천하는 셋으로 나뉘는 길로 들어섰다.',
    sides: [
      { faction: 'wei', label: '조조군' },
      { faction: 'wu', label: '손권군' },
      { faction: 'shu', label: '유비군' },
    ],
    steps: [
      {
        date: '208년 10월',
        title: '손유 동맹',
        chapter: '연의 42~44회',
        summary:
          '조조는 강릉을 차지하고 손권에게 80만 대군으로 사냥을 하자는 편지를 보냈다. 노숙이 하구로 와 유비를 만났고, 제갈량은 시상으로 가 항복을 주장하는 강동의 선비들을 말로 꺾고 손권과 주유를 설득했다. 손권은 탁자 모서리를 칼로 베며 결전을 선언했다.',
        moves: [
          mv('wei', ['changban', 'jiangling'], 'advance', '조조, 강릉 확보', {
            size: 3,
            commanders: ['cao-cao'],
          }),
          mv('wu', ['chaisang', 'xiakou'], 'advance', '노숙', { commanders: ['lu-su'] }),
          mv('shu', ['xiakou', 'chaisang'], 'advance', '제갈량 사신', {
            order: 1,
            commanders: ['zhuge-liang'],
          }),
          mv('wu', ['chaisang', 'xiakou', 'chibi'], 'advance', '주유·정보 3만', {
            order: 2,
            size: 2,
            commanders: ['zhou-yu', 'cheng-pu'],
          }),
          mv('wei', ['jiangling', [113.0, 30.0], 'wulin'], 'advance', '조조 수륙군 동진', {
            order: 2,
            size: 3,
          }),
        ],
        events: [ev('chaisang', 'info', '설전군유, 손권의 결단', 'wu', 1)],
        territory: T_208,
        people: [
          'cao-cao',
          'lu-su',
          'zhuge-liang',
          'sun-quan',
          'zhou-yu',
          'zhang-zhao',
          'cheng-pu',
        ],
      },
      {
        date: '208년 11 ~ 12월',
        title: '반간계, 고육계, 연환계',
        chapter: '연의 45~49회',
        summary:
          '조조가 보낸 장간은 주유가 흘린 가짜 편지를 훔쳐 와 형주 수군을 이끌던 채모와 장윤을 죽게 만들었다. 황개는 주유에게 곤장을 맞는 고육계로 거짓 항복을 믿게 했고, 방통은 배 멀미에 시달리는 조조에게 배를 쇠사슬로 묶으라고 권했다. 제갈량은 안개 속에서 짚단 실은 배로 화살 10만 개를 얻고, 칠성단에서 동남풍을 빌었다.',
        moves: [
          mv('wei', ['wulin', 'chibi'], 'feint', '장간의 방문', { commanders: ['jiang-gan'] }),
          mv('wu', ['chibi', [113.55, 29.97]], 'feint', '짚단 배, 화살 10만', {
            order: 1,
            commanders: ['zhuge-liang', 'lu-su'],
          }),
        ],
        events: [
          ev('wulin', 'death', '채모·장윤 처형', 'wei'),
          ev('chibi', 'info', '고육계, 황개의 거짓 항복', 'wu', 1),
          ev([113.42, 30.1], 'info', '연환계, 배를 묶다', 'wei', 1),
          ev([113.8, 29.75], 'info', '칠성단, 동남풍', 'shu', 2),
        ],
        people: [
          'zhou-yu',
          'jiang-gan',
          'cai-mao',
          'zhang-yun',
          'huang-gai',
          'pang-tong',
          'zhuge-liang',
          'lu-su',
        ],
        notes: [
          note(
            '화살 10만 개와 동남풍',
            '제갈량이 짚단 실은 배로 조조의 화살을 받아 오고, 칠성단에서 제사를 올려 동남풍을 일으킨다.',
            '정사에서 제갈량은 동맹을 성사시킨 사신이었을 뿐 적벽의 작전에는 등장하지 않는다. 배에 화살을 받아 온 이야기는 훗날 손권이 유수에서 배 한쪽에 화살을 받아 균형을 잡은 일화를 옮겨 온 것이다.',
          ),
        ],
      },
      {
        date: '208년 12월',
        title: '적벽의 불길',
        chapter: '연의 49회',
        summary:
          '동남풍이 불자 황개는 기름 먹인 마른 풀을 실은 배 수십 척을 이끌고 항복하는 척 다가가 불을 붙였다. 쇠사슬로 묶인 조조의 배들은 흩어지지도 못하고 타올랐고, 불길은 강기슭의 영채까지 번졌다. 주유는 그 뒤를 따라 강을 건너 공격했다.',
        moves: [
          mv('wu', ['chibi', 'wulin'], 'raid', '황개 화선', { size: 2, commanders: ['huang-gai'] }),
          mv('wu', ['chibi', [113.35, 30.1]], 'advance', '주유 총공격', {
            order: 1,
            size: 3,
            commanders: ['zhou-yu', 'gan-ning', 'ling-tong'],
          }),
        ],
        events: [ev('wulin', 'battle', '조조 수군 전소', 'wu')],
        people: ['huang-gai', 'zhou-yu', 'gan-ning', 'cheng-pu', 'cao-cao'],
      },
      {
        date: '208년 12월',
        title: '화용도',
        chapter: '연의 50회',
        summary:
          '조조는 진흙탕이 된 화용도로 달아나며 웃을 때마다 매복을 만났다. 조운과 장비에게 차례로 쫓긴 끝에 화용도에서 관우를 만났으나, 관우는 지난날의 은혜를 떠올려 길을 열어 주었다. 조조는 조인에게 강릉을 맡기고 북쪽으로 돌아갔다.',
        moves: [
          mv('wei', ['wulin', 'huarong', 'jiangling'], 'retreat', '조조 패주', {
            size: 2,
            commanders: ['cao-cao', 'xu-chu', 'zhang-liao'],
          }),
          mv('shu', ['xiakou', [113.1, 30.3]], 'raid', '조운·장비 매복', {
            commanders: ['zhao-yun', 'zhang-fei'],
          }),
          mv('shu', ['xiakou', [113.4, 30.4], 'huarong'], 'raid', '관우 매복', {
            order: 1,
            commanders: ['guan-yu'],
          }),
          mv('wei', ['jiangling', 'xiangyang'], 'retreat', '조조 북귀', {
            order: 2,
            commanders: ['cao-cao'],
          }),
        ],
        events: [
          ev('huarong', 'info', '관우, 조조를 놓아주다', 'shu', 1),
          ev('jiangling', 'info', '조인, 강릉 수비', 'wei', 2),
        ],
        people: ['cao-cao', 'guan-yu', 'zhao-yun', 'zhang-fei', 'cao-ren', 'zhuge-liang'],
        notes: [
          note(
            '화용도의 관우',
            '제갈량은 관우에게 군령장을 쓰게 하고 화용도를 지키게 하지만, 관우는 의리 때문에 조조를 놓아준다.',
            '배송지 주석이 인용한 『산양공재기』에는 조조가 화용도의 진흙길에 풀을 깔고 겨우 지나갔다는 기록만 있다. 관우가 매복했다가 놓아준 이야기는 연의의 창작이다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'nanjun',
    ko: '남군 공방과 형남 평정',
    hanja: '南郡之戰',
    period: '209년',
    year: 209,
    chapters: '연의 51~53회',
    place: 'jiangling',
    summary:
      '적벽 이후 주유는 강릉의 조인과 1년 넘게 싸웠고, 그 사이 유비는 장강 남쪽의 네 군을 차지해 처음으로 자기 땅을 가졌다.',
    sides: [
      { faction: 'wu', label: '주유' },
      { faction: 'wei', label: '조인' },
      { faction: 'shu', label: '유비' },
      { faction: 'liubiao', label: '형남 4군 태수' },
    ],
    steps: [
      {
        date: '209년',
        title: '강릉 공방',
        chapter: '연의 51~52회',
        summary:
          '주유는 강릉을 지키는 조인과 맞서다 화살을 맞았다. 주유가 죽은 척해 조인을 성 밖으로 끌어내 크게 이겼지만, 연의에서는 그 사이 조운이 빈 강릉성을 먼저 차지하고 제갈량이 병부로 형주와 양양까지 손에 넣어 주유를 분통 터지게 한다.',
        moves: [
          mv('wu', ['chibi', 'jiangling'], 'advance', '주유·감녕', {
            size: 2,
            commanders: ['zhou-yu', 'gan-ning', 'cheng-pu'],
          }),
          mv('wei', ['jiangling', 'xiangyang'], 'retreat', '조인 철수', {
            order: 1,
            commanders: ['cao-ren'],
          }),
          mv('shu', ['gongan', 'jiangling'], 'raid', '조운, 강릉을 가로채다 (연의)', {
            order: 1,
            commanders: ['zhao-yun'],
          }),
        ],
        events: [
          ev([112.35, 30.3], 'battle', '주유, 화살에 맞다', 'wei'),
          ev('jiangling', 'fall', '강릉 함락', 'wu', 1),
        ],
        territory: T_208,
        people: ['zhou-yu', 'cao-ren', 'gan-ning', 'zhao-yun', 'zhuge-liang'],
        notes: [
          note(
            '강릉의 주인',
            '주유가 피 흘려 싸우는 동안 제갈량이 조운을 보내 강릉을 먼저 차지한다.',
            '정사에서는 주유가 조인을 몰아내고 강릉을 차지해 남군태수가 되었다. 유비는 공안에 머물렀고, 주유가 죽은 뒤 손권에게서 남군을 빌렸다.',
          ),
        ],
      },
      {
        date: '209년',
        title: '형남 4군 평정',
        chapter: '연의 52~53회',
        summary:
          '유비는 장강 남쪽으로 군대를 나눠 보냈다. 영릉의 유도는 항복했고, 형도영은 조운에게 죽었다. 계양의 조범은 조운에게, 무릉의 금선은 장비에게 무너졌다. 장사에서는 관우와 겨루던 황충을 한현이 처형하려 하자 위연이 한현을 죽이고 황충과 함께 귀순했다.',
        moves: [
          mv('shu', ['gongan', 'lingling'], 'advance', '제갈량·장비, 영릉으로', {
            size: 2,
            commanders: ['zhuge-liang', 'zhang-fei'],
          }),
          mv('shu', ['lingling', 'guiyang'], 'advance', '조운, 계양으로', {
            order: 1,
            commanders: ['zhao-yun'],
          }),
          mv('shu', ['gongan', 'wuling'], 'advance', '장비, 무릉으로', {
            order: 1,
            commanders: ['zhang-fei'],
          }),
          mv('shu', ['gongan', 'changsha'], 'advance', '관우, 장사로', {
            order: 2,
            commanders: ['guan-yu'],
          }),
        ],
        events: [
          ev('lingling', 'surrender', '유도 항복', 'shu'),
          ev('guiyang', 'surrender', '조범 항복', 'shu', 1),
          ev('wuling', 'fall', '금선 패사', 'shu', 1),
          ev('changsha', 'surrender', '황충·위연 귀순', 'shu', 2),
        ],
        territory: { jing: 'shu' },
        people: [
          'zhuge-liang',
          'zhao-yun',
          'zhang-fei',
          'guan-yu',
          'huang-zhong',
          'wei-yan',
          'han-xuan',
          'zhao-fan',
          'liu-du',
          'jin-xuan',
          'xing-daorong',
        ],
      },
    ],
  },
  {
    id: 'tongguan',
    ko: '동관·위수 전투',
    hanja: '潼關之戰',
    period: '211년',
    year: 211,
    chapters: '연의 57~59회',
    place: 'tongguan',
    summary:
      '서량의 마초와 한수가 10만 대군으로 동관을 막아서자 조조가 직접 나섰다. 조조는 수염을 자르고 전포를 버리며 도망칠 만큼 몰렸지만, 가후의 이간계로 마초와 한수를 갈라놓고 관중을 차지했다.',
    sides: [
      { faction: 'xiliang', label: '마초·한수' },
      { faction: 'wei', label: '조조군' },
    ],
    steps: [
      {
        date: '211년 3 ~ 7월',
        title: '마초의 거병',
        chapter: '연의 57~58회',
        summary:
          '연의에서는 조조가 마등을 허도로 불러 죽이자, 복수를 다짐한 마초가 한수와 함께 10만 대군을 일으켜 장안을 함락하고 동관까지 나아간다. 조조는 친히 대군을 이끌고 서쪽으로 갔다.',
        moves: [
          mv('xiliang', ['wuwei', 'jicheng', 'changan', 'tongguan'], 'advance', '마초·한수 10만', {
            size: 3,
            commanders: ['ma-chao', 'han-sui', 'pang-de', 'ma-dai'],
          }),
          mv('wei', ['ye', 'luoyang', 'tongguan'], 'advance', '조조 서정', {
            order: 1,
            size: 3,
            commanders: ['cao-cao', 'xu-chu', 'cao-hong', 'xu-huang'],
          }),
        ],
        events: [ev('changan', 'fall', '장안 함락 (연의)', 'xiliang')],
        territory: { ...T_211, sili: 'xiliang' },
        people: ['ma-chao', 'han-sui', 'pang-de', 'ma-teng', 'cao-cao'],
        notes: [
          note(
            '마등의 죽음',
            '마등이 먼저 조조에게 죽고, 마초가 아버지의 원수를 갚으려 군사를 일으킨다.',
            '정사에서는 순서가 반대다. 마등은 이미 조정에 들어가 업에 있었고, 마초가 반란을 일으키자 이듬해 마등과 그 일족이 처형되었다.',
          ),
        ],
      },
      {
        date: '211년 8월',
        title: '할수기포, 황하를 건너다',
        chapter: '연의 58회',
        summary:
          '조조가 황하를 건너려는 순간 마초가 들이닥쳤다. "붉은 전포를 입은 자가 조조다"라는 외침에 전포를 벗어 던지고, "수염이 긴 자가 조조다"라는 말에 수염까지 잘랐다. 허저가 배를 저어 조조를 구했고, 서황과 주령은 먼저 포판진으로 건너가 강 서쪽에 거점을 만들었다.',
        moves: [
          mv('wei', ['tongguan', [110.35, 34.75], [110.2, 34.85]], 'raid', '서황·주령, 포판 도하', {
            commanders: ['xu-huang'],
          }),
          mv('wei', ['tongguan', [110.15, 34.68]], 'advance', '조조 본군 도하', {
            order: 1,
            size: 2,
            commanders: ['cao-cao', 'xu-chu'],
          }),
          mv(
            'xiliang',
            [
              [109.95, 34.55],
              [110.12, 34.66],
            ],
            'raid',
            '마초 습격',
            { order: 1, commanders: ['ma-chao'] },
          ),
        ],
        events: [ev([110.15, 34.66], 'battle', '수염을 자르고 전포를 버리다', 'xiliang', 1)],
        people: ['cao-cao', 'xu-chu', 'xu-huang', 'ma-chao'],
      },
      {
        date: '211년 9월',
        title: '이간계와 위남 결전',
        chapter: '연의 59회',
        summary:
          '가후는 한수에게 곳곳을 지운 편지를 보내 마초가 한수를 의심하게 만들었다. 마초는 한수의 왼팔을 베었고, 서량군은 서로 싸우다 위남에서 조조에게 크게 졌다. 마초는 서쪽으로 달아났다.',
        moves: [
          mv(
            'wei',
            [
              [110.0, 34.6],
              [109.5, 34.5],
            ],
            'advance',
            '조조 총공격',
            { size: 3, commanders: ['cao-cao'] },
          ),
          mv('xiliang', [[109.5, 34.5], 'changan', 'jicheng'], 'retreat', '마초 서쪽으로', {
            order: 1,
            commanders: ['ma-chao', 'pang-de'],
          }),
        ],
        events: [ev([109.5, 34.48], 'battle', '가후의 이간계, 위남 결전', 'wei')],
        territory: { sili: 'wei' },
        people: ['jia-xu', 'han-sui', 'ma-chao', 'cao-cao', 'yan-xing'],
      },
    ],
  },
  {
    id: 'yizhou',
    ko: '유비의 입촉',
    hanja: '劉備入蜀',
    period: '211 ~ 214년',
    year: 211,
    chapters: '연의 60~65회',
    place: 'luocheng',
    summary:
      '장로를 막아 달라는 유장의 초청으로 익주에 들어간 유비는 결국 유장과 등을 돌렸다. 방통을 잃는 희생을 치르며 3년 만에 성도를 손에 넣었고, 이로써 천하삼분의 한 축이 완성되었다.',
    sides: [
      { faction: 'shu', label: '유비군' },
      { faction: 'liuzhang', label: '유장군' },
      { faction: 'zhanglu', label: '장로' },
    ],
    steps: [
      {
        date: '211년 12월',
        title: '장송과 법정, 유비를 맞다',
        chapter: '연의 60~61회',
        summary:
          '장송은 조조에게 홀대받고 돌아와 유장에게 유비를 불러 장로를 막자고 권했다. 법정이 유비를 맞으러 왔고, 유비는 형주를 제갈량과 관우에게 맡기고 방통·황충·위연과 함께 익주로 들어갔다. 부성에서 유장과 큰 잔치를 벌인 뒤 가맹관에 머물렀다.',
        moves: [
          mv('shu', ['gongan', 'baidi', 'jiangzhou', 'fucheng'], 'advance', '유비 입촉', {
            size: 2,
            commanders: ['liu-bei', 'pang-tong', 'huang-zhong', 'wei-yan'],
          }),
          mv('liuzhang', ['chengdu', 'fucheng'], 'advance', '유장 영접', {
            commanders: ['liu-zhang'],
          }),
          mv('shu', ['fucheng', 'jiameng'], 'advance', '가맹관 주둔', { order: 1 }),
        ],
        events: [ev('fucheng', 'info', '부성 연회', 'liuzhang', 1)],
        territory: T_211,
        people: [
          'liu-bei',
          'pang-tong',
          'fa-zheng',
          'zhang-song',
          'liu-zhang',
          'huang-quan',
          'wang-lei',
        ],
      },
      {
        date: '212 ~ 214년',
        title: '부성 점거와 낙성 공방',
        chapter: '연의 62~63회',
        summary:
          '장송이 유비와 내통한 일이 드러나 처형되자 유비는 유장과 갈라섰다. 백수관의 양회와 고패를 베고 부성을 차지한 뒤 낙성을 에워쌌다. 낙성은 1년 가까이 버텼고, 방통은 낙봉파에서 장임의 매복에 걸려 화살에 맞아 죽었다.',
        moves: [
          mv('shu', ['jiameng', 'fucheng'], 'advance', '유비, 남쪽으로', {
            size: 2,
            commanders: ['liu-bei', 'huang-zhong', 'wei-yan'],
          }),
          mv('shu', ['fucheng', 'luocheng'], 'advance', '낙성 포위', {
            order: 1,
            size: 2,
            commanders: ['liu-bei', 'pang-tong'],
          }),
        ],
        events: [
          ev('chengdu', 'death', '장송 처형', 'liuzhang'),
          ev([104.5, 31.15], 'death', '낙봉파, 방통 전사', 'liuzhang', 1),
        ],
        people: ['liu-bei', 'pang-tong', 'zhang-ren', 'liu-gui', 'leng-bao', 'zhang-song'],
        notes: [
          note(
            '낙봉파',
            '방통은 유비와 말을 바꿔 탔다가 "봉황이 떨어지는 언덕"이라는 낙봉파에서 유비로 오인되어 화살을 맞는다.',
            '정사 방통전은 방통이 낙성을 공격하다 날아온 화살에 맞아 서른여섯에 죽었다고만 적는다. 말을 바꿔 탄 일과 낙봉파라는 지명은 연의의 창작이다.',
          ),
        ],
      },
      {
        date: '214년',
        title: '형주군 서진과 성도 포위',
        chapter: '연의 63~65회',
        summary:
          '제갈량은 관우에게 형주를 맡기고 장비·조운과 함께 장강을 거슬러 올라왔다. 장비는 파군에서 사로잡은 엄안을 의로 대해 귀순시켰다. 낙성이 무너지고, 장로에게 의탁했던 마초까지 유비에게 귀순하자 유장은 성문을 열고 항복했다.',
        moves: [
          mv('shu', ['gongan', 'baidi', 'jiangzhou'], 'advance', '제갈량·장비·조운', {
            size: 2,
            commanders: ['zhuge-liang', 'zhang-fei', 'zhao-yun'],
          }),
          mv('shu', ['jiangzhou', [105.3, 30.6], 'chengdu'], 'advance', '장비, 북쪽으로', {
            order: 1,
            commanders: ['zhang-fei', 'yan-yan'],
          }),
          mv('shu', ['luocheng', 'chengdu'], 'advance', '유비 본군', {
            order: 1,
            size: 2,
            commanders: ['liu-bei'],
          }),
          mv('shu', ['hanzhong', [105.5, 31.8], 'chengdu'], 'advance', '마초 귀순', {
            order: 1,
            commanders: ['ma-chao'],
          }),
        ],
        events: [
          ev('jiangzhou', 'surrender', '엄안 의석', 'shu'),
          ev('luocheng', 'fall', '낙성 함락', 'shu', 1),
          ev('chengdu', 'surrender', '유장 항복', 'shu', 2),
        ],
        territory: { yi: 'shu' },
        people: [
          'zhuge-liang',
          'zhang-fei',
          'zhao-yun',
          'yan-yan',
          'ma-chao',
          'liu-zhang',
          'liu-bei',
        ],
      },
    ],
  },
  {
    id: 'hefei',
    ko: '합비 소요진 전투',
    hanja: '逍遙津之戰',
    period: '215년',
    year: 215,
    chapters: '연의 67회',
    place: 'hefei',
    summary:
      '조조가 한중으로 간 틈을 타 손권이 10만 대군으로 합비를 쳤지만, 장료·이전·악진이 지키는 7천의 수비군에게 막혔다. 장료의 8백 결사대가 손권의 본진까지 휘저으며 강동에 이름을 떨쳤다.',
    sides: [
      { faction: 'wu', label: '손권군' },
      { faction: 'wei', label: '장료·이전·악진' },
    ],
    steps: [
      {
        date: '215년 8월',
        title: '손권 10만 북상',
        chapter: '연의 67회',
        summary:
          '손권은 여몽·감녕·능통 등과 10만 대군을 이끌고 합비를 에워쌌다. 조조는 미리 "적이 오면 장료와 이전은 나가 싸우고 악진은 성을 지켜라"라는 봉함 명령을 남겨 두었다.',
        moves: [
          mv('wu', ['jianye', 'ruxu', 'hefei'], 'advance', '손권 10만', {
            size: 3,
            commanders: ['sun-quan', 'lu-meng', 'gan-ning', 'ling-tong'],
          }),
        ],
        events: [ev('hefei', 'siege', '합비 포위', 'wu')],
        territory: T_215,
        people: [
          'sun-quan',
          'lu-meng',
          'gan-ning',
          'ling-tong',
          'zhang-liao',
          'li-dian',
          'yue-jin',
        ],
      },
      {
        date: '215년 8월',
        title: '장료의 8백 기, 소요진',
        chapter: '연의 67회',
        summary:
          '장료는 8백 명의 결사대로 새벽에 손권의 진영에 뛰어들어 손권을 언덕 위로 몰아붙였다. 10여 일 뒤 손권이 물러나는 길에 장료가 소요진에서 다시 덮쳤다. 다리가 끊어진 곳을 손권이 말을 박차 뛰어넘었고, 능통과 감녕이 목숨을 걸고 막아 겨우 빠져나갔다.',
        moves: [
          mv('wei', ['hefei', [117.36, 31.94]], 'raid', '장료 8백 결사대', {
            commanders: ['zhang-liao', 'li-dian'],
          }),
          mv('wu', ['hefei', [117.33, 31.8], 'ruxu'], 'retreat', '손권 철수', {
            order: 1,
            size: 2,
            commanders: ['sun-quan'],
          }),
          mv('wei', ['hefei', [117.32, 31.81]], 'raid', '장료 추격', {
            order: 1,
            commanders: ['zhang-liao'],
          }),
        ],
        events: [
          ev([117.37, 31.96], 'battle', '손권 본진 돌파', 'wei'),
          ev([117.3, 31.8], 'battle', '소요진, 손권 위기', 'wei', 1),
        ],
        people: ['zhang-liao', 'sun-quan', 'ling-tong', 'gan-ning', 'li-dian'],
        notes: [
          note(
            '다리를 뛰어넘은 손권',
            '끊어진 다리 앞에서 손권이 말을 뒤로 물렸다가 채찍질해 단숨에 뛰어넘는다.',
            '연의와 정사가 거의 같다. 장료전에 8백 결사대 이야기가, 배송지 주석의 『강표전』에 다리를 뛰어넘은 이야기가 나온다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'hanzhong',
    ko: '한중 공방전',
    hanja: '漢中之戰',
    period: '215 ~ 219년',
    year: 215,
    chapters: '연의 67~72회',
    place: 'dingjun',
    summary:
      '조조가 장로를 굴복시켜 한중을 차지하자, 익주의 목구멍이 막힌 유비는 법정의 계책에 따라 한중을 노렸다. 정군산에서 황충이 하후연을 베고, 한수에서 조운이 버티자 조조는 "계륵"이라는 말을 남기고 물러났다.',
    sides: [
      { faction: 'wei', label: '조조군' },
      { faction: 'shu', label: '유비군' },
      { faction: 'zhanglu', label: '장로' },
    ],
    steps: [
      {
        date: '215년',
        title: '조조의 한중 평정',
        chapter: '연의 67회',
        summary:
          '조조는 양평관에서 장위를 무찌르고 한중으로 들어갔다. 장로는 창고를 봉해 둔 채 파중으로 달아났다가 항복했다.',
        moves: [
          mv('wei', ['changan', 'chencang', [106.7, 33.8], 'yangping'], 'advance', '조조 서정', {
            size: 3,
            commanders: ['cao-cao', 'xiahou-yuan', 'zhang-he'],
          }),
          mv('zhanglu', ['yangping', 'hanzhong'], 'retreat', '장위 패주', {
            order: 1,
            commanders: ['zhang-wei'],
          }),
        ],
        events: [
          ev('yangping', 'battle', '양평관 돌파', 'wei', 1),
          ev('hanzhong', 'surrender', '장로 항복', 'wei', 1),
        ],
        territory: T_215,
        people: ['cao-cao', 'zhang-lu', 'zhang-wei', 'yan-pu', 'yang-song', 'xiahou-yuan'],
      },
      {
        date: '217 ~ 219년 1월',
        title: '정군산, 하후연의 최후',
        chapter: '연의 70~71회',
        summary:
          '유비는 양평관으로 나아가 하후연과 2년 가까이 대치했다. 법정의 계책으로 정군산을 차지한 뒤, 황충이 북을 울리며 산 위에서 내리쳐 하후연을 베었다.',
        moves: [
          mv('shu', ['chengdu', 'langzhong', 'yangping'], 'advance', '유비 북진', {
            size: 3,
            commanders: ['liu-bei', 'fa-zheng', 'huang-zhong'],
          }),
          mv('shu', ['yangping', 'dingjun'], 'raid', '황충 돌격', {
            order: 1,
            commanders: ['huang-zhong'],
          }),
        ],
        events: [ev('dingjun', 'death', '황충, 하후연을 베다', 'shu', 1)],
        people: ['liu-bei', 'fa-zheng', 'huang-zhong', 'xiahou-yuan', 'zhang-he'],
        notes: [
          note(
            '하후연을 벤 사람',
            '황충이 칼을 들어 하후연을 머리부터 어깨까지 두 쪽으로 가른다.',
            '정사 황충전에도 황충이 앞장서 하후연을 베었다고 나온다. 연의의 과장은 있지만 큰 틀은 같다.',
          ),
        ],
      },
      {
        date: '219년 3 ~ 5월',
        title: '한수의 공성계와 계륵',
        chapter: '연의 71~72회',
        summary:
          '조조가 직접 대군을 이끌고 왔지만, 조운은 영채 문을 활짝 열어 두는 공성계로 조조군을 물리쳤다. 오가지도 가지도 못하게 된 조조가 그날의 암호를 "계륵"이라 하자, 양수는 철군을 짐작하고 짐을 꾸리다 처형되었다. 조조는 결국 한중을 내주었고, 유비는 한중왕에 올랐다.',
        moves: [
          mv('wei', ['changan', [107.3, 33.9], [106.9, 33.22]], 'advance', '조조 친정', {
            size: 3,
            commanders: ['cao-cao'],
          }),
          mv('shu', ['dingjun', [106.85, 33.15]], 'advance', '조운·황충', {
            commanders: ['zhao-yun', 'huang-zhong'],
          }),
          mv('wei', [[106.9, 33.22], [107.3, 33.9], 'changan'], 'retreat', '조조 철수', {
            order: 1,
            size: 2,
          }),
        ],
        events: [
          ev([106.88, 33.12], 'battle', '한수, 조운의 공성계', 'shu'),
          ev([107.1, 33.55], 'death', '계륵, 양수 처형', 'wei', 1),
          ev('hanzhong', 'info', '유비, 한중왕 즉위', 'shu', 1),
        ],
        people: ['zhao-yun', 'huang-zhong', 'cao-cao', 'yang-xiu', 'liu-bei'],
        notes: [
          note(
            '계륵과 양수',
            '양수가 "계륵"의 뜻을 알아채고 짐을 꾸리자 조조는 군심을 어지럽혔다며 그를 처형한다.',
            '계륵 일화는 배송지 주석의 『구주춘추』에 나온다. 그러나 양수는 그해 가을, 조식과 가깝고 원술의 조카라는 이유로 처형되었다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'fancheng',
    ko: '번성 전투와 관우의 최후',
    hanja: '樊城之戰',
    period: '219년',
    year: 219,
    chapters: '연의 73~77회',
    place: 'maicheng',
    summary:
      '관우가 번성을 에워싸고 우금의 7군을 물에 잠기게 해 중원을 뒤흔들었다. 그러나 손권이 여몽을 보내 형주를 등 뒤에서 빼앗았고, 고립된 관우는 맥성을 빠져나가다 사로잡혀 죽었다.',
    sides: [
      { faction: 'shu', label: '관우' },
      { faction: 'wei', label: '조인·우금·서황' },
      { faction: 'wu', label: '여몽·육손' },
    ],
    steps: [
      {
        date: '219년 7 ~ 8월',
        title: '수엄칠군',
        chapter: '연의 74회',
        summary:
          '관우가 양양과 번성을 에워싸자 조조는 우금과 방덕에게 7군을 주어 구원하게 했다. 가을 장마에 한수가 넘치자 관우는 배를 타고 물에 잠긴 우금의 군을 덮쳤다. 우금은 항복했고, 관을 짊어지고 출전한 방덕은 끝까지 굴하지 않다 목이 베였다.',
        moves: [
          mv('shu', ['jiangling', 'xiangyang', 'fancheng'], 'advance', '관우 북벌', {
            size: 2,
            commanders: ['guan-yu', 'guan-ping'],
          }),
          mv('wei', ['wan', [112.3, 32.2]], 'advance', '우금·방덕 7군', {
            size: 2,
            commanders: ['yu-jin', 'pang-de'],
          }),
          mv('shu', ['fancheng', [112.3, 32.2]], 'raid', '수공', {
            order: 1,
            commanders: ['guan-yu'],
          }),
        ],
        events: [
          ev('fancheng', 'siege', '번성 포위', 'shu'),
          ev([112.32, 32.22], 'battle', '수엄칠군, 방덕 참수', 'shu', 1),
        ],
        territory: T_215,
        people: ['guan-yu', 'guan-ping', 'cao-ren', 'yu-jin', 'pang-de', 'man-chong'],
      },
      {
        date: '219년 윤10월',
        title: '여몽의 백의도강',
        chapter: '연의 75~76회',
        summary:
          '여몽은 병을 핑계로 물러나 젊은 육손을 내세워 관우를 방심하게 했다. 그리고 군사들에게 흰 옷을 입혀 장사꾼으로 꾸민 배로 강변의 봉화대를 하나씩 접수했다. 공안의 부사인과 강릉의 미방이 싸우지도 않고 항복했다. 같은 때 서황이 번성을 구원해 관우를 물리쳤다.',
        moves: [
          mv('wei', ['wan', 'fancheng'], 'advance', '서황 구원', {
            size: 2,
            commanders: ['xu-huang'],
          }),
          mv(
            'wu',
            ['chaisang', 'xiakou', [112.6, 30.25], 'gongan', 'jiangling'],
            'raid',
            '여몽 백의도강',
            { order: 1, size: 2, commanders: ['lu-meng', 'lu-xun'] },
          ),
        ],
        events: [
          ev('fancheng', 'battle', '서황, 관우를 물리치다', 'wei'),
          ev('gongan', 'surrender', '부사인 항복', 'wu', 1),
          ev('jiangling', 'surrender', '미방 항복', 'wu', 1),
        ],
        people: ['lu-meng', 'lu-xun', 'fu-shiren', 'mi-fang', 'xu-huang', 'guan-yu'],
      },
      {
        date: '219년 12월',
        title: '맥성',
        chapter: '연의 76~77회',
        summary:
          '돌아갈 곳을 잃은 관우는 작은 성 맥성에 들어갔다. 상용의 유봉과 맹달은 구원을 거절했다. 관우는 관평과 함께 서쪽으로 빠져나가다 임저에서 반장의 부장 마충에게 사로잡혔고, 손권의 항복 권유를 거절하고 목이 베였다.',
        moves: [
          mv('shu', ['fancheng', 'xiangyang', [112.0, 31.2], 'maicheng'], 'retreat', '관우 남하', {
            commanders: ['guan-yu', 'guan-ping'],
          }),
          mv('shu', ['maicheng', [111.6, 31.0]], 'retreat', '맥성 탈출', {
            order: 1,
            commanders: ['guan-yu', 'guan-ping'],
          }),
          mv('wu', ['jiangling', [111.65, 30.95]], 'raid', '반장·마충 매복', {
            order: 1,
            commanders: ['pan-zhang', 'ma-zhong-wu'],
          }),
        ],
        events: [
          ev('shangyong', 'info', '유봉·맹달, 구원 거절', 'shu'),
          ev([111.62, 30.98], 'death', '관우·관평 참수', 'wu', 1),
        ],
        territory: { jing: 'wu' },
        people: [
          'guan-yu',
          'guan-ping',
          'liu-feng',
          'meng-da',
          'pan-zhang',
          'ma-zhong-wu',
          'sun-quan',
          'zhou-cang',
        ],
        notes: [
          note(
            '여몽의 죽음',
            '관우의 혼령이 축하연 자리에서 여몽에게 씌어 여몽이 피를 쏟고 죽는다.',
            '정사 여몽전에서 여몽은 관우를 사로잡은 직후 병으로 죽었다. 손권이 극진히 간호했지만 마흔둘의 나이로 세상을 떠났다.',
          ),
        ],
      },
    ],
  },
]
