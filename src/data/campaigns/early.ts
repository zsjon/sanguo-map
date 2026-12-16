import { ev, mv, note } from '@/data/campaigns/helpers'
import type { Campaign } from '@/types/campaign'

export const EARLY_CAMPAIGNS: Campaign[] = [
  {
    id: 'huangjin',
    ko: '황건적의 난',
    hanja: '黃巾之亂',
    period: '184년',
    year: 184,
    chapters: '연의 1~2회',
    place: 'guangzong',
    summary:
      '태평도의 장각이 "창천은 이미 죽었고 황천이 일어서리라"를 외치며 일으킨 대규모 농민 봉기. 후한 조정은 황보숭·주준·노식을 보내 진압했고, 이 싸움에서 유비·조조·손견이 처음 이름을 알렸다.',
    sides: [
      { faction: 'huangjin', label: '황건적' },
      { faction: 'han', label: '후한 관군' },
      { faction: 'shu', label: '유비 의병' },
      { faction: 'wei', label: '조조' },
    ],
    steps: [
      {
        date: '184년 2월',
        title: '창천이사, 황천당립',
        chapter: '연의 1회',
        summary:
          '장각은 거록에서 스스로 천공장군이라 칭하고 36방의 신도들과 함께 일제히 일어났다. 머리에 누런 두건을 둘러 황건적이라 불렸다. 탁군에서는 유비·관우·장비가 복숭아밭에서 의형제를 맺고 의병을 모아 유주태수 유언 휘하로 들어갔다.',
        moves: [
          mv('huangjin', ['guangzong', 'ye'], 'advance', '장각의 무리', {
            size: 2,
            commanders: ['zhang-jiao', 'zhang-bao', 'zhang-liang'],
          }),
          mv('huangjin', [[114.4, 36.0], 'xuchang'], 'advance', '영천 황건적', {
            order: 1,
            commanders: ['bo-cai'],
          }),
          mv('huangjin', [[112.9, 33.9], 'wan'], 'advance', '남양 황건적', {
            order: 1,
            commanders: ['zhang-mancheng'],
          }),
          mv('shu', ['zhuo', 'pingyuan'], 'advance', '유비 삼형제 의병', {
            order: 1,
            commanders: ['liu-bei', 'guan-yu', 'zhang-fei'],
          }),
        ],
        events: [
          ev('guangzong', 'info', '장각 거병', 'huangjin'),
          ev('zhuo', 'info', '도원결의', 'shu'),
        ],
        people: [
          'zhang-jiao',
          'zhang-bao',
          'zhang-liang',
          'liu-bei',
          'guan-yu',
          'zhang-fei',
          'liu-yan',
        ],
      },
      {
        date: '184년 여름 ~ 겨울',
        title: '영천·완성·광종 토벌',
        chapter: '연의 1~2회',
        summary:
          '황보숭과 주준은 영천에서 파재에게 포위되었으나 바람을 타고 불을 질러 크게 이겼고, 기도위 조조가 달려와 함께 추격했다. 북쪽에서는 노식이 광종의 장각을 에워쌌다가 환관의 모함으로 압송되었고, 뒤를 이은 황보숭이 광종을 함락했다. 장각은 이미 병으로 죽은 뒤였다. 주준은 손견과 함께 완성의 잔당을 쓸어 냈다.',
        moves: [
          mv('han', ['luoyang', 'xuchang'], 'advance', '황보숭·주준', {
            size: 2,
            commanders: ['huangfu-song', 'zhu-jun'],
          }),
          mv('wei', ['luoyang', [113.4, 34.3], 'xuchang'], 'advance', '조조 합류', {
            commanders: ['cao-cao'],
          }),
          mv('han', ['luoyang', 'guangzong'], 'advance', '노식', {
            size: 2,
            commanders: ['lu-zhi'],
          }),
          mv('shu', ['pingyuan', 'guangzong'], 'advance', '유비, 노식을 돕다', { order: 1 }),
          mv('han', ['xuchang', 'wan'], 'advance', '주준·손견, 완성으로', {
            order: 2,
            size: 2,
            commanders: ['zhu-jun', 'sun-jian'],
          }),
        ],
        events: [
          ev('xuchang', 'battle', '장사 화공, 파재 패주', 'han', 1),
          ev('guangzong', 'fall', '광종 함락, 장각 병사', 'han', 2),
          ev('wan', 'battle', '완성 탈환', 'han', 2),
        ],
        people: [
          'huangfu-song',
          'zhu-jun',
          'lu-zhi',
          'cao-cao',
          'sun-jian',
          'liu-bei',
          'dong-zhuo',
        ],
        notes: [
          note(
            '유비 삼형제의 활약',
            '유비 삼형제는 정원지를 베고 장보·장량을 무찌르는 등 곳곳에서 큰 공을 세우지만, 연줄이 없어 겨우 안희현위 자리를 얻는다.',
            '정사에는 유비가 황건적 토벌에 공을 세워 안희현위가 되었다는 정도만 있다. 관우·장비가 이때 어떤 싸움을 했는지는 기록이 없다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'anti-dong',
    ko: '반동탁 연합',
    hanja: '反董卓聯合',
    period: '190 ~ 191년',
    year: 190,
    chapters: '연의 5~6회',
    place: 'hulao',
    summary:
      '낙양을 장악하고 황제를 갈아치운 동탁에 맞서 관동의 제후들이 원소를 맹주로 연합군을 꾸렸다. 연의는 사수관과 호뢰관의 싸움을 화려하게 그리지만, 연합군은 서로 눈치만 보다 흩어졌고 동탁은 낙양을 불태우고 장안으로 옮겨 갔다.',
    sides: [
      { faction: 'dongzhuo', label: '동탁군' },
      { faction: 'yuanshao', label: '원소(맹주)' },
      { faction: 'wei', label: '조조' },
      { faction: 'wu', label: '손견' },
      { faction: 'shu', label: '유비 삼형제' },
    ],
    steps: [
      {
        date: '190년 1월',
        title: '산조 회맹',
        chapter: '연의 5회',
        summary:
          '조조가 진류에서 거짓 조서로 격문을 돌리자 열여덟 제후가 호응했다. 원소가 맹주가 되어 산조에 모였고, 장사태수 손견은 남양의 원술에게서 군량을 받기로 하고 북상했다. 공손찬을 따라온 유비 삼형제도 말석에 앉았다.',
        moves: [
          mv('yuanshao', ['nanpi', 'ye', 'suanzao'], 'advance', '원소', {
            size: 2,
            commanders: ['yuan-shao'],
          }),
          mv('wei', ['chenliu', 'suanzao'], 'advance', '조조 거병', { commanders: ['cao-cao'] }),
          mv('wu', ['changsha', 'wan'], 'advance', '손견 북상', {
            size: 2,
            commanders: ['sun-jian'],
          }),
          mv('gongsunzan', ['ji', 'pingyuan', 'suanzao'], 'advance', '공손찬과 유비', {
            order: 1,
            commanders: ['gongsun-zan', 'liu-bei'],
          }),
        ],
        events: [ev('suanzao', 'info', '열여덟 제후 회맹', 'yuanshao', 1)],
        people: [
          'yuan-shao',
          'cao-cao',
          'sun-jian',
          'yuan-shu',
          'gongsun-zan',
          'liu-bei',
          'kong-rong',
        ],
        notes: [
          note(
            '열여덟 제후',
            '원소·원술·조조·손견·공손찬·마등·도겸·공융 등 열여덟 명의 제후가 모인다.',
            '정사에서 실제로 군대를 일으킨 것은 원소·원술·한복·공주·유대·왕광·장막·장초·교모·원유·포신·조조 등이다. 마등·도겸·공손찬·공융은 연의가 끼워 넣었다.',
          ),
        ],
      },
      {
        date: '190년',
        title: '사수관과 호뢰관',
        chapter: '연의 5회',
        summary:
          '선봉 손견은 원술이 군량을 끊는 바람에 화웅에게 패했다. 화웅이 연합군 장수들을 잇달아 베자, 마궁수에 불과하던 관우가 나서 조조가 따라 준 술이 식기 전에 화웅의 목을 들고 돌아왔다. 동탁은 여포를 호뢰관에 보냈고, 유비·관우·장비가 셋이서 여포와 맞섰다.',
        moves: [
          mv('wu', ['suanzao', 'hulao'], 'advance', '손견 선봉', { commanders: ['sun-jian'] }),
          mv('dongzhuo', ['luoyang', [113.0, 34.8]], 'advance', '화웅·여포', {
            size: 2,
            commanders: ['hua-xiong', 'lu-bu'],
          }),
          mv('shu', ['suanzao', [113.3, 34.85]], 'raid', '관우 출진', {
            order: 1,
            commanders: ['guan-yu'],
          }),
        ],
        events: [
          ev([113.05, 34.8], 'battle', '관우, 화웅을 베다', 'shu', 1),
          ev('hulao', 'battle', '삼영전여포', 'shu', 1),
        ],
        people: ['sun-jian', 'hua-xiong', 'guan-yu', 'lu-bu', 'zhang-fei', 'liu-bei', 'cao-cao'],
        notes: [
          note(
            '화웅을 벤 사람',
            '관우가 데운 술이 식기도 전에 화웅을 베어 온다(온주참화웅).',
            '정사 손견전에는 손견이 양인에서 동탁군을 크게 깨고 화웅의 목을 베었다고 나온다. 삼영전여포 역시 연의의 창작이다.',
          ),
        ],
      },
      {
        date: '190년 2월 ~ 191년',
        title: '장안 천도와 낙양의 불길',
        chapter: '연의 6회',
        summary:
          '동탁은 낙양의 궁궐과 민가를 불태우고 황제와 백성을 장안으로 끌고 갔다. 다른 제후들이 머뭇거리는 사이 조조만 홀로 추격했다가 형양에서 서영에게 크게 졌다. 손견은 불탄 낙양에 들어가 우물에서 전국옥새를 얻었고, 연합군은 서로 다투다 흩어졌다.',
        moves: [
          mv('dongzhuo', ['luoyang', 'changan'], 'retreat', '장안 천도', {
            size: 3,
            commanders: ['dong-zhuo', 'li-ru'],
          }),
          mv('wei', ['suanzao', [113.35, 34.75]], 'advance', '조조 단독 추격', {
            order: 1,
            commanders: ['cao-cao', 'cao-hong'],
          }),
          mv('wu', ['hulao', 'luoyang'], 'advance', '손견, 낙양 입성', {
            order: 1,
            commanders: ['sun-jian'],
          }),
        ],
        events: [
          ev('luoyang', 'fall', '낙양 소각', 'dongzhuo'),
          ev([113.4, 34.7], 'battle', '형양, 조조 패배', 'dongzhuo', 1),
          ev([112.75, 34.6], 'info', '손견, 옥새를 얻다', 'wu', 1),
        ],
        people: ['dong-zhuo', 'li-ru', 'cao-cao', 'cao-hong', 'xu-rong', 'sun-jian'],
      },
    ],
  },
  {
    id: 'jieqiao',
    ko: '계교 전투와 손견의 최후',
    hanja: '界橋之戰',
    period: '191 ~ 192년',
    year: 191,
    chapters: '연의 7회',
    place: 'jieqiao',
    summary:
      '연합군이 흩어진 뒤 제후들은 서로의 땅을 노리기 시작했다. 원소는 꾀를 써서 한복에게서 기주를 빼앗고 계교에서 공손찬을 꺾었으며, 형주를 노린 손견은 현산에서 매복에 걸려 목숨을 잃었다.',
    sides: [
      { faction: 'yuanshao', label: '원소군' },
      { faction: 'gongsunzan', label: '공손찬군' },
      { faction: 'wu', label: '손견' },
      { faction: 'liubiao', label: '유표' },
    ],
    steps: [
      {
        date: '191년',
        title: '원소, 기주를 빼앗다',
        chapter: '연의 7회',
        summary:
          '원소는 공손찬에게 기주를 함께 치자고 꾀어 놓고, 겁에 질린 한복을 설득해 기주를 넘겨받았다. 약속한 몫을 받지 못하고 동생 공손월까지 잃은 공손찬은 원소에게 원한을 품었다.',
        moves: [
          mv('yuanshao', ['nanpi', 'ye'], 'advance', '원소, 업 입성', {
            size: 2,
            commanders: ['yuan-shao'],
          }),
          mv('gongsunzan', ['ji', [115.8, 38.0]], 'feint', '공손찬 남하', {
            commanders: ['gongsun-zan'],
          }),
        ],
        events: [ev('ye', 'surrender', '한복, 기주를 넘겨주다', 'yuanshao', 0)],
        people: ['yuan-shao', 'han-fu', 'gongsun-zan', 'ju-shou', 'tian-feng'],
      },
      {
        date: '191 ~ 192년',
        title: '현산, 손견의 최후',
        chapter: '연의 7회',
        summary:
          '원술의 부추김을 받은 손견은 장강을 거슬러 올라가 황조를 깨고 양양을 에워쌌다. 그러나 유표의 장수 여공이 현산에 숨겨 둔 군사들의 돌과 화살에 맞아 서른일곱의 나이로 죽었다. 손책은 황조와 맞바꾸어 아버지의 시신을 돌려받았다.',
        moves: [
          mv('wu', ['changsha', 'xiakou', 'xiangyang'], 'advance', '손견, 형주 공격', {
            size: 2,
            commanders: ['sun-jian', 'cheng-pu', 'huang-gai', 'han-dang'],
          }),
          mv('liubiao', ['xiangyang', [112.05, 31.93]], 'raid', '여공 매복', { order: 1 }),
        ],
        events: [
          ev('xiakou', 'battle', '황조 격파', 'wu'),
          ev([112.03, 31.9], 'death', '현산, 손견 전사', 'liubiao', 1),
        ],
        people: ['sun-jian', 'sun-ce', 'liu-biao', 'huang-zu', 'cheng-pu', 'huang-gai'],
        notes: [
          note(
            '손견의 죽음',
            '여공이 매복시킨 군사들이 던진 돌과 화살을 맞고 죽는다.',
            '정사 손견전은 황조의 군사가 쏜 화살에 맞아 죽었다고 하고, 주석의 『영웅기』는 돌에 맞았다고 하는 등 기록이 엇갈린다. 연도도 191년과 192년 두 설이 있다.',
          ),
        ],
      },
      {
        date: '192년 봄',
        title: '계교 전투',
        chapter: '연의 7회',
        summary:
          '공손찬은 백마의종을 앞세워 계교로 내려왔다. 원소는 국의의 강노병을 앞에 세워 기병 돌격을 무너뜨렸다. 연의에서는 이 싸움에서 원소 진영을 떠난 조운이 처음 등장해 문추에게 쫓기던 공손찬을 구한다.',
        moves: [
          mv('gongsunzan', ['ji', [115.9, 38.3], 'jieqiao'], 'advance', '공손찬 백마의종', {
            size: 2,
            commanders: ['gongsun-zan', 'zhao-yun'],
          }),
          mv('yuanshao', ['ye', 'jieqiao'], 'advance', '원소·국의', {
            size: 2,
            commanders: ['yuan-shao', 'qu-yi', 'wen-chou'],
          }),
          mv('gongsunzan', ['jieqiao', [115.8, 38.0], 'ji'], 'retreat', '공손찬 퇴각', {
            order: 1,
          }),
        ],
        events: [ev('jieqiao', 'battle', '계교 전투, 조운 등장', 'yuanshao', 1)],
        people: ['gongsun-zan', 'yuan-shao', 'qu-yi', 'wen-chou', 'zhao-yun'],
        notes: [
          note(
            '조운의 등장',
            '원소의 사람됨에 실망한 조운이 공손찬에게 와 문추와 50여 합을 겨루며 공손찬을 구한다.',
            '정사 조운전에는 조운이 고을 사람들을 이끌고 공손찬에게 갔다는 기록만 있고, 계교 전투에서의 활약은 나오지 않는다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'dong-death',
    ko: '동탁 주살과 장안의 혼란',
    hanja: '誅董卓',
    period: '192년',
    year: 192,
    chapters: '연의 8~10회',
    place: 'changan',
    summary:
      '사도 왕윤이 여포를 끌어들여 동탁을 죽였지만, 동탁의 옛 부하 이각과 곽사가 장안을 함락하면서 조정은 더 큰 혼란에 빠졌다.',
    sides: [
      { faction: 'han', label: '왕윤' },
      { faction: 'lubu', label: '여포' },
      { faction: 'dongzhuo', label: '동탁·이각·곽사' },
    ],
    steps: [
      {
        date: '192년 4월',
        title: '연환계, 동탁의 최후',
        chapter: '연의 8~9회',
        summary:
          '왕윤은 가기 초선을 여포와 동탁에게 차례로 약속해 두 사람 사이를 갈라놓았다. 동탁이 황제의 선양을 받는다는 말에 미오에서 장안으로 들어오자, 여포가 조서를 받들어 동탁을 찔렀다.',
        moves: [
          mv('dongzhuo', ['mei', 'changan'], 'advance', '동탁 입궁', { commanders: ['dong-zhuo'] }),
        ],
        events: [
          ev('changan', 'death', '여포, 동탁을 베다', 'han', 1),
          ev('mei', 'fall', '미오 몰수', 'han', 1),
        ],
        people: ['wang-yun', 'diaochan', 'lu-bu', 'dong-zhuo', 'li-ru', 'cai-yong'],
        notes: [
          note(
            '초선',
            '왕윤의 수양딸 초선이 연환계로 동탁과 여포를 이간한다.',
            '정사에는 여포가 동탁의 시녀와 몰래 정을 통해 들킬까 두려워했다는 기록만 있다. 초선이라는 이름과 연환계는 연의와 그 이전 설화의 창작이다.',
          ),
        ],
      },
      {
        date: '192년 6월',
        title: '이각·곽사의 장안 함락',
        chapter: '연의 9회',
        summary:
          '왕윤이 동탁의 옛 부하들을 용서하지 않자, 가후의 권유를 받은 이각과 곽사가 군사를 모아 장안으로 쳐들어왔다. 여포는 성을 버리고 달아났고 왕윤은 죽임을 당했다.',
        moves: [
          mv('dongzhuo', ['tongguan', 'changan'], 'advance', '이각·곽사', {
            size: 3,
            commanders: ['li-jue', 'guo-si', 'jia-xu'],
          }),
          mv('lubu', ['changan', [110.5, 33.9], 'wan'], 'retreat', '여포 탈출', {
            order: 1,
            commanders: ['lu-bu'],
          }),
        ],
        events: [ev('changan', 'fall', '장안 함락, 왕윤 사망', 'dongzhuo', 1)],
        people: ['li-jue', 'guo-si', 'jia-xu', 'lu-bu', 'wang-yun'],
      },
    ],
  },
  {
    id: 'xuzhou',
    ko: '서주 정벌과 복양 전투',
    hanja: '濮陽之戰',
    period: '193 ~ 195년',
    year: 193,
    chapters: '연의 10~12회',
    place: 'puyang',
    summary:
      '아버지 조숭이 도겸의 부하에게 죽자 조조는 서주를 피로 물들였다. 그 틈에 진궁과 장막이 여포를 연주로 끌어들였고, 조조는 복양에서 여포와 1년 넘게 싸운 끝에 연주를 되찾았다.',
    sides: [
      { faction: 'wei', label: '조조군' },
      { faction: 'taoqian', label: '도겸' },
      { faction: 'lubu', label: '여포·진궁' },
      { faction: 'shu', label: '유비' },
    ],
    steps: [
      {
        date: '193 ~ 194년',
        title: '조숭 피살과 서주 원정',
        chapter: '연의 10~11회',
        summary:
          '낭야에서 연주로 오던 조숭 일가가 도겸의 부하 장개에게 몰살당했다. 복수를 다짐한 조조는 서주로 쳐들어가 지나는 곳마다 백성을 학살했다. 북해의 공융과 평원의 유비가 도겸을 도우러 왔다.',
        moves: [
          mv('wei', ['juancheng', 'pengcheng', 'xiapi'], 'advance', '조조, 서주로', {
            size: 3,
            order: 1,
            commanders: ['cao-cao', 'xiahou-dun'],
          }),
          mv('shu', ['pingyuan', [117.3, 35.6], 'xiapi'], 'advance', '유비 구원', {
            order: 2,
            commanders: ['liu-bei', 'guan-yu', 'zhang-fei'],
          }),
        ],
        events: [
          ev([117.6, 35.3], 'death', '조숭 피살', 'taoqian'),
          ev('pengcheng', 'battle', '팽성 학살', 'wei', 1),
        ],
        people: ['cao-song', 'zhang-kai', 'tao-qian', 'cao-cao', 'liu-bei', 'kong-rong', 'mi-zhu'],
      },
      {
        date: '194년 여름',
        title: '여포의 연주 탈취',
        chapter: '연의 11회',
        summary:
          '조조가 서주에 있는 사이 진궁과 장막이 여포를 맞아들여 연주의 거의 모든 고을이 여포에게 넘어갔다. 순욱과 정욱이 견성·범·동아 세 성만 겨우 지켜 냈고, 조조는 급히 군대를 돌렸다.',
        moves: [
          mv('lubu', ['chenliu', 'puyang'], 'advance', '여포·진궁', {
            size: 2,
            commanders: ['lu-bu', 'chen-gong', 'zhang-miao'],
          }),
          mv('wei', ['xiapi', 'pengcheng', 'juancheng'], 'retreat', '조조 회군', {
            order: 1,
            size: 2,
            commanders: ['cao-cao'],
          }),
        ],
        events: [ev('juancheng', 'info', '순욱·정욱, 세 성을 지키다', 'wei')],
        people: ['lu-bu', 'chen-gong', 'zhang-miao', 'xun-yu', 'cheng-yu', 'cao-cao'],
      },
      {
        date: '194 ~ 195년',
        title: '복양 전투',
        chapter: '연의 11~12회',
        summary:
          '조조는 복양의 부호 전씨가 성문을 열어 주겠다는 거짓 편지에 속아 성에 들어갔다가 불길에 휩싸여 화상을 입었다. 메뚜기 떼로 기근이 들어 양쪽 모두 물러났고, 이듬해 조조가 다시 여포를 깨뜨리자 여포는 서주의 유비에게 몸을 의탁했다. 도겸은 죽으며 서주를 유비에게 넘겼다.',
        moves: [
          mv('wei', ['juancheng', 'puyang'], 'advance', '조조, 복양 공격', {
            size: 2,
            commanders: ['cao-cao', 'dian-wei'],
          }),
          mv('lubu', ['puyang', 'xiaopei'], 'retreat', '여포, 유비에게', {
            order: 1,
            commanders: ['lu-bu', 'chen-gong'],
          }),
        ],
        events: [
          ev('puyang', 'battle', '화공, 조조 화상', 'lubu'),
          ev('xiapi', 'info', '도겸 사망, 유비 서주목', 'shu', 1),
        ],
        people: ['cao-cao', 'dian-wei', 'lu-bu', 'chen-gong', 'tao-qian', 'liu-bei'],
        notes: [
          note(
            '여포가 놓친 조조',
            '불길 속에서 여포가 조조를 붙잡고도 알아보지 못하고 "조조는 어디 있느냐"고 묻자, 조조가 누런 말을 탄 자라고 둘러대 빠져나간다.',
            '배송지 주석이 인용한 『헌제춘추』에 거의 같은 일화가 실려 있다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'emperor',
    ko: '헌제의 동귀와 허도 천도',
    hanja: '天子東歸',
    period: '195 ~ 196년',
    year: 195,
    chapters: '연의 13~14회',
    place: 'xuchang',
    summary:
      '이각과 곽사가 서로 싸우는 틈에 헌제가 장안을 빠져나와 낙양으로 돌아왔다. 폐허가 된 낙양에서 굶주리던 황제를 조조가 맞아들여 허로 옮기면서, 조조는 "천자를 끼고 제후를 호령하는" 자리에 섰다.',
    sides: [
      { faction: 'han', label: '헌제' },
      { faction: 'dongzhuo', label: '이각·곽사' },
      { faction: 'wei', label: '조조' },
    ],
    steps: [
      {
        date: '195년 7월 ~ 12월',
        title: '장안 탈출',
        chapter: '연의 13회',
        summary:
          '이각과 곽사가 서로 황제와 대신을 인질로 잡고 싸우자, 헌제는 양봉·동승의 호위를 받으며 동쪽으로 달아났다. 이각과 곽사가 다시 손잡고 뒤쫓아 조양에서 황제 일행을 덮쳤고, 헌제는 겨우 황하를 건너 안읍으로 피했다.',
        moves: [
          mv('han', ['changan', 'tongguan', [111.2, 34.78]], 'retreat', '헌제 동귀', {
            commanders: ['liu-xie', 'dong-cheng'],
          }),
          mv('dongzhuo', ['changan', 'tongguan', [111.1, 34.7]], 'raid', '이각·곽사 추격', {
            order: 1,
            size: 2,
            commanders: ['li-jue', 'guo-si'],
          }),
        ],
        events: [ev([111.15, 34.73], 'battle', '조양 습격', 'dongzhuo', 1)],
        people: ['liu-xie', 'dong-cheng', 'li-jue', 'guo-si', 'yang-biao'],
      },
      {
        date: '196년',
        title: '낙양 귀환과 허도 천도',
        chapter: '연의 14회',
        summary:
          '이듬해 낙양에 돌아온 황제와 대신들은 궁궐이 모두 불타 풀을 뜯어 먹으며 지냈다. 순욱은 천자를 받드는 것이 천하의 대의라며 조조에게 영접을 권했고, 조조는 낙양에 들어가 황제를 자신의 근거지인 허로 옮겼다.',
        moves: [
          mv('han', [[111.2, 34.78], 'luoyang'], 'retreat', '낙양으로', {
            commanders: ['liu-xie'],
          }),
          mv('wei', ['xuchang', 'luoyang'], 'advance', '조조 영접', {
            order: 1,
            size: 2,
            commanders: ['cao-cao'],
          }),
          mv('han', ['luoyang', 'xuchang'], 'advance', '허도 천도', { order: 2, size: 2 }),
        ],
        events: [
          ev('luoyang', 'info', '폐허가 된 낙양', 'han'),
          ev('xuchang', 'info', '허, 새 도읍이 되다', 'wei', 2),
        ],
        people: ['liu-xie', 'cao-cao', 'xun-yu', 'dong-zhao', 'dong-cheng'],
        notes: [
          note(
            '천자를 맞이하자는 건의',
            '순욱이 진 문공과 한 고조의 고사를 들어 천자를 받들라고 권한다.',
            '정사 순욱전에도 같은 건의가 있고, 동소전에는 동소가 허로 옮기자고 권한 기록이 있다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'wancheng',
    ko: '완성 전투',
    hanja: '宛城之戰',
    period: '197년',
    year: 197,
    chapters: '연의 16회',
    place: 'wan',
    summary:
      '조조는 완성의 장수에게서 항복을 받아 냈지만, 장수의 숙모를 취했다가 원한을 사 밤중에 기습을 받았다. 이 싸움에서 조조는 맏아들 조앙과 조카 조안민, 그리고 호위 전위를 잃었다.',
    sides: [
      { faction: 'wei', label: '조조군' },
      { faction: 'zhangxiu', label: '장수군' },
    ],
    steps: [
      {
        date: '197년 1월',
        title: '장수의 항복',
        chapter: '연의 16회',
        summary:
          '조조가 15만 대군을 이끌고 남양으로 내려오자 장수는 가후의 권유로 싸우지 않고 항복했다.',
        moves: [
          mv('wei', ['xuchang', 'wan'], 'advance', '조조 남정', {
            size: 3,
            commanders: ['cao-cao', 'dian-wei', 'cao-ang'],
          }),
        ],
        events: [ev('wan', 'surrender', '장수 항복', 'wei')],
        people: ['cao-cao', 'zhang-xiu', 'jia-xu', 'dian-wei'],
      },
      {
        date: '197년 1월',
        title: '전위의 죽음',
        chapter: '연의 16회',
        summary:
          '조조가 장제의 아내 추씨를 취하자 장수는 가후와 짜고 밤중에 조조의 진영을 덮쳤다. 전위는 술에 취해 쌍극을 빼앗긴 채로도 영채 문을 막고 싸우다 죽었다. 조앙은 자기 말을 아버지에게 내주고 전사했고, 조조는 겨우 무음까지 달아났다.',
        moves: [
          mv('zhangxiu', [[112.65, 33.1], 'wan'], 'raid', '장수 야습', {
            size: 2,
            commanders: ['zhang-xiu', 'hu-juer'],
          }),
          mv('wei', ['wan', [113.0, 33.4], 'xuchang'], 'retreat', '조조 패주', {
            order: 1,
            commanders: ['cao-cao'],
          }),
        ],
        events: [ev('wan', 'death', '전위·조앙 전사', 'zhangxiu', 1)],
        people: ['zhang-xiu', 'jia-xu', 'hu-juer', 'lady-zou', 'dian-wei', 'cao-ang', 'cao-cao'],
        notes: [
          note(
            '전위의 쌍극',
            '호거아가 전위를 술에 취하게 한 뒤 그의 쌍극을 훔쳐 간다.',
            '정사 전위전에는 전위가 영채 문을 막고 수십 명을 상대하다 죽었다는 기록이 있다. 호거아가 쌍극을 훔쳤다는 이야기는 연의의 창작이다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'xiapi',
    ko: '하비 전투와 여포의 최후',
    hanja: '下邳之戰',
    period: '198년',
    year: 198,
    chapters: '연의 18~19회',
    place: 'xiapi',
    summary:
      '서주를 차지한 여포가 소패의 유비를 치자 조조가 직접 나섰다. 하비성에 갇힌 여포는 물에 잠긴 성에서 부하들의 배신으로 사로잡혀 백문루에서 목숨을 잃었다.',
    sides: [
      { faction: 'lubu', label: '여포군' },
      { faction: 'wei', label: '조조군' },
      { faction: 'shu', label: '유비' },
    ],
    steps: [
      {
        date: '198년 9월',
        title: '여포의 소패 공격',
        chapter: '연의 18회',
        summary:
          '여포는 고순과 장료를 보내 소패의 유비를 쳤다. 구원하러 온 하후돈은 조성이 쏜 화살에 왼쪽 눈을 맞자 "부모의 정혈을 버릴 수 없다"며 눈알을 삼키고 싸웠다. 소패가 함락되자 유비는 조조에게 달아났다.',
        moves: [
          mv('lubu', ['xiapi', 'xiaopei'], 'advance', '고순·장료', {
            size: 2,
            commanders: ['gao-shun', 'zhang-liao'],
          }),
          mv('wei', ['xuchang', [115.5, 34.4], 'xiaopei'], 'advance', '하후돈 구원', {
            order: 1,
            commanders: ['xiahou-dun'],
          }),
          mv('shu', ['xiaopei', [115.5, 34.3], 'xuchang'], 'retreat', '유비 패주', {
            order: 2,
            commanders: ['liu-bei'],
          }),
        ],
        events: [ev('xiaopei', 'battle', '하후돈, 눈에 화살', 'lubu', 1)],
        people: ['gao-shun', 'zhang-liao', 'xiahou-dun', 'liu-bei'],
        notes: [
          note(
            '눈알을 삼킨 하후돈',
            '하후돈이 화살과 함께 빠진 눈알을 삼키고 활을 쏜 조성을 찔러 죽인다.',
            '정사 하후돈전에는 여포를 치다 날아온 화살에 왼쪽 눈을 다쳤다는 기록만 있다. 눈알을 삼킨 이야기는 연의의 창작이다.',
          ),
        ],
      },
      {
        date: '198년 10월',
        title: '조조 친정, 하비 포위',
        chapter: '연의 19회',
        summary:
          '조조는 유비와 함께 동쪽으로 나아가 팽성을 함락하고 하비를 에워쌌다. 진궁은 성 밖에 진을 쳐 앞뒤로 협공하자고 했지만, 여포는 아내의 만류에 성 안에만 머물렀다.',
        moves: [
          mv('wei', ['xuchang', 'pengcheng', 'xiapi'], 'advance', '조조 친정', {
            size: 3,
            commanders: ['cao-cao', 'guo-jia', 'xun-you'],
          }),
          mv('shu', ['xuchang', [116.5, 34.0], 'pengcheng'], 'advance', '유비 동행', {
            commanders: ['liu-bei', 'guan-yu', 'zhang-fei'],
          }),
        ],
        events: [
          ev('pengcheng', 'fall', '팽성 함락', 'wei'),
          ev('xiapi', 'siege', '하비 포위', 'wei', 1),
        ],
        people: ['cao-cao', 'guo-jia', 'xun-you', 'lu-bu', 'chen-gong', 'chen-deng'],
      },
      {
        date: '198년 12월',
        title: '수공과 백문루',
        chapter: '연의 19회',
        summary:
          '곽가와 순유의 계책으로 사수와 기수의 물을 끌어들이자 하비성이 물에 잠겼다. 후성이 적토마를 훔쳐 달아나고, 송헌과 위속이 잠든 여포를 묶어 성문을 열었다. 여포는 백문루에서 살려 달라 빌었지만, 유비가 "정원과 동탁의 일을 잊으셨습니까"라고 한마디 하자 조조는 그를 목매달았다. 진궁과 고순도 죽었고 장료는 조조에게 귀순했다.',
        moves: [
          mv(
            'wei',
            [
              [118.2, 34.4],
              [118.05, 34.2],
            ],
            'raid',
            '사수·기수 물길',
            { size: 2 },
          ),
          mv('lubu', ['xiapi', [117.6, 34.4]], 'retreat', '후성, 적토마를 훔쳐 투항', {
            order: 1,
            commanders: ['hou-cheng'],
          }),
        ],
        events: [
          ev('xiapi', 'surrender', '송헌·위속, 여포를 묶다', 'wei', 1),
          ev([117.85, 34.0], 'death', '백문루, 여포 처형', 'wei', 2),
        ],
        territory: { xu: 'wei' },
        people: [
          'lu-bu',
          'chen-gong',
          'gao-shun',
          'zhang-liao',
          'hou-cheng',
          'song-xian',
          'wei-xu',
          'liu-bei',
          'cao-cao',
        ],
        notes: [
          note(
            '유비의 한마디',
            '여포가 유비에게 살려 달라고 하자 유비는 정원과 동탁의 일을 상기시켜 조조의 마음을 굳힌다.',
            '정사 여포전에도 같은 대화가 있다. 여포는 "이 귀 큰 놈이 가장 믿을 수 없다"고 외쳤다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'yijing',
    ko: '역경 전투',
    hanja: '易京之戰',
    period: '198 ~ 199년',
    year: 199,
    chapters: '연의 22회',
    place: 'yijing',
    summary:
      '계교 이후 밀리던 공손찬은 역경에 높은 누대와 겹겹의 해자를 쌓고 틀어박혔다. 원소는 땅굴을 파 누대를 무너뜨렸고, 공손찬은 처자를 죽이고 스스로 불길에 몸을 던졌다. 원소는 하북 4주의 주인이 되었다.',
    sides: [
      { faction: 'yuanshao', label: '원소군' },
      { faction: 'gongsunzan', label: '공손찬군' },
      { faction: 'huangjin', label: '흑산적' },
    ],
    steps: [
      {
        date: '198 ~ 199년 3월',
        title: '역경의 누대',
        chapter: '연의 22회',
        summary:
          '원소가 역경을 에워싸자 공손찬은 아들 공손속을 흑산적 장연에게 보내 구원을 청했다. 원소는 공손찬이 보낸 편지를 가로채 약속한 봉화를 거짓으로 올렸고, 성에서 나온 공손찬은 매복에 걸려 크게 졌다. 원소는 땅굴을 파서 누대 밑을 받친 기둥을 불태웠고, 누대가 무너지자 공손찬은 스스로 목숨을 끊었다.',
        moves: [
          mv('gongsunzan', ['ji', 'yijing'], 'retreat', '공손찬 농성', {
            commanders: ['gongsun-zan'],
          }),
          mv('yuanshao', ['ye', 'nanpi', 'yijing'], 'advance', '원소 대군', {
            size: 3,
            commanders: ['yuan-shao'],
          }),
          mv('huangjin', ['jinyang', [115.0, 38.6]], 'advance', '흑산적 구원군', {
            order: 1,
            commanders: ['zhang-yan'],
          }),
          mv('gongsunzan', ['yijing', [116.0, 38.8]], 'raid', '공손찬 출격', { order: 1 }),
        ],
        events: [
          ev([116.0, 38.8], 'battle', '거짓 봉화, 매복', 'yuanshao', 1),
          ev('yijing', 'death', '누대 붕괴, 공손찬 자결', 'yuanshao', 2),
        ],
        territory: { you: 'yuanshao', ji: 'yuanshao', qing: 'yuanshao', bing: 'yuanshao' },
        people: ['gongsun-zan', 'yuan-shao', 'zhang-yan'],
      },
    ],
  },
]
