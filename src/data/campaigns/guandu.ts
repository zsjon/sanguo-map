import type { Campaign } from '@/types/campaign'

export const GUANDU: Campaign = {
  id: 'guandu',
  ko: '관도대전',
  hanja: '官渡之戰',
  period: '199 ~ 207년',
  year: 200,
  chapters: '연의 24~33회',
  place: 'guandu',
  summary:
    '하북 4주를 손에 넣은 원소가 대군을 이끌고 남하하고, 헌제를 끼고 있던 조조가 관도에서 이를 막아 낸 싸움. 오소의 군량을 불태운 한 번의 기습으로 승부가 갈렸고, 조조는 이후 하북 전체를 차지해 북방의 패자가 되었다.',
  sides: [
    { faction: 'yuanshao', label: '원소군' },
    { faction: 'wei', label: '조조군' },
    { faction: 'shu', label: '유비 일행' },
    { faction: 'wu', label: '손씨' },
  ],
  ancientRivers: [
    {
      label: '후한 시대 황하',
      coords: [
        [113.35, 34.9],
        [113.9, 35.1],
        [114.3, 35.38],
        [114.58, 35.63],
        [115.05, 35.82],
        [115.6, 36.0],
        [116.1, 36.25],
        [116.5, 36.55],
        [117.0, 37.0],
        [117.6, 37.4],
        [118.4, 37.75],
      ],
    },
  ],
  steps: [
    {
      date: '199년 ~ 200년 1월',
      title: '전야: 하북 통일과 유비의 이탈',
      chapter: '연의 21~25회',
      summary:
        '원소는 역경에서 공손찬을 멸하고 기주·청주·유주·병주를 모두 차지했다. 조조는 원소의 남하에 대비해 관도에 진을 쳤다. 그 사이 서주의 유비가 조조를 배반하자 조조는 원소가 움직이기 전에 직접 동쪽으로 가서 유비를 쳤다. 유비는 원소에게 달아났고, 하비를 지키던 관우는 유비의 부인들을 지키기 위해 조조에게 조건부로 항복했다. 완성의 장수도 가후의 권유로 조조에게 귀순했다.',
      moves: [
        {
          faction: 'wei',
          route: ['xuchang', 'xiaopei'],
          kind: 'advance',
          label: '조조 동정',
          size: 2,
          commanders: ['cao-cao'],
        },
        {
          faction: 'shu',
          route: ['xiaopei', 'pingyuan', 'ye'],
          kind: 'retreat',
          label: '유비, 원소에게',
          commanders: ['liu-bei'],
          order: 1,
        },
        {
          faction: 'zhangxiu',
          route: ['wan', 'xuchang'],
          kind: 'advance',
          label: '장수 귀순',
          size: 1,
          commanders: ['zhang-xiu', 'jia-xu'],
        },
      ],
      events: [
        { place: 'yijing', kind: 'fall', label: '공손찬 멸망 (199)', faction: 'yuanshao' },
        {
          place: 'xiapi',
          kind: 'surrender',
          label: '관우, 조조에게 항복',
          faction: 'wei',
          order: 1,
        },
      ],
      territory: {
        ji: 'yuanshao',
        qing: 'yuanshao',
        you: 'yuanshao',
        bing: 'yuanshao',
        yan: 'wei',
        yu: 'wei',
        xu: 'wei',
        sili: 'wei',
        jing: 'liubiao',
        yang: 'wu',
        yi: 'liuzhang',
        liang: 'xiliang',
        jiao: 'none',
      },
      people: ['yuan-shao', 'cao-cao', 'liu-bei', 'guan-yu', 'zhang-xiu', 'jia-xu'],
      notes: [
        {
          topic: '관우의 세 가지 약속',
          novel:
            '관우는 한나라에 항복하는 것이지 조조에게 항복하는 것이 아니며, 두 형수를 받들고, 유비의 소식을 들으면 곧 떠난다는 세 가지 조건을 걸고 항복한다.',
          history:
            '정사에는 조조가 관우를 사로잡아 편장군으로 삼고 후하게 대했다는 기록만 있다. 세 가지 약속은 연의의 창작이다.',
        },
      ],
    },
    {
      date: '200년 2월',
      title: '원소의 남하, 백마 포위',
      chapter: '연의 25회',
      summary:
        '원소는 저수와 전풍의 신중론을 물리치고 10만 대군을 일으켜 여양으로 나아갔다. 선봉 안량이 곽도·순우경과 함께 황하를 건너 동군태수 유연이 지키는 백마를 에워쌌다. 조조는 허도를 순욱에게 맡기고 관도로 올라왔다.',
      moves: [
        {
          faction: 'yuanshao',
          route: ['ye', 'liyang'],
          kind: 'advance',
          label: '원소 본군',
          size: 3,
          commanders: ['yuan-shao', 'ju-shou'],
        },
        {
          faction: 'yuanshao',
          route: ['liyang', 'baima'],
          kind: 'advance',
          label: '안량 선봉',
          size: 2,
          commanders: ['yan-liang', 'guo-tu', 'chunyu-qiong'],
          order: 1,
        },
        {
          faction: 'wei',
          route: ['xuchang', 'guandu'],
          kind: 'advance',
          label: '조조 본군',
          size: 2,
          commanders: ['cao-cao'],
        },
      ],
      events: [
        { place: 'baima', kind: 'siege', label: '백마 포위', faction: 'yuanshao', order: 1 },
      ],
      people: ['yuan-shao', 'yan-liang', 'ju-shou', 'tian-feng', 'cao-cao', 'xun-yu'],
      notes: [
        {
          topic: '전풍과 저수의 간언',
          novel:
            '전풍은 출병을 말리다 옥에 갇히고, 저수는 원소가 자기 말을 듣지 않자 재산을 친척에게 나눠 주고 출전한다.',
          history:
            '정사도 거의 같다. 전풍은 지구전을 주장하다 투옥되었고, 저수는 출전 전에 일족에게 재산을 나눠 주었다.',
        },
      ],
    },
    {
      date: '200년 4월',
      title: '성동격서, 안량의 최후',
      chapter: '연의 25회',
      summary:
        '순유가 계책을 냈다. 조조가 연진으로 가 황하를 건너 원소의 뒤를 치는 척하자, 원소는 군을 서쪽으로 돌렸다. 그 틈에 조조는 경기병을 이끌고 백마로 내달렸고, 관우가 적진 한가운데로 뛰어들어 안량의 목을 베었다. 백마의 포위가 풀렸다.',
      moves: [
        {
          faction: 'wei',
          route: ['guandu', [114.1, 35.15], 'yanjin'],
          kind: 'feint',
          label: '연진으로 양동',
          size: 2,
          commanders: ['cao-cao', 'xun-you'],
        },
        {
          faction: 'yuanshao',
          route: ['liyang', [114.4, 35.62], 'yanjin'],
          kind: 'advance',
          label: '원소, 서쪽으로',
          size: 2,
          order: 1,
        },
        {
          faction: 'wei',
          route: ['yanjin', [114.5, 35.47], 'baima'],
          kind: 'raid',
          label: '관우·장료 급습',
          size: 2,
          commanders: ['guan-yu', 'zhang-liao'],
          order: 2,
        },
      ],
      events: [
        { place: 'baima', kind: 'battle', label: '관우, 안량을 베다', faction: 'wei', order: 2 },
      ],
      people: ['cao-cao', 'xun-you', 'guan-yu', 'zhang-liao', 'yan-liang'],
      notes: [
        {
          topic: '안량의 죽음',
          novel: '안량은 관우를 유비가 보낸 사람으로 여겨 머뭇거리다 미처 손쓸 새도 없이 베인다.',
          history:
            '관우전에도 관우가 만군 속에서 안량을 찔러 머리를 베어 왔다는 기록이 있다. 다만 안량이 방심한 까닭은 연의가 덧붙인 것이다.',
        },
      ],
    },
    {
      date: '200년 4월',
      title: '연진, 문추의 죽음',
      chapter: '연의 26회',
      summary:
        '조조는 백마의 백성을 이끌고 황하를 따라 서쪽으로 물러났다. 원소는 문추와 유비에게 기병을 주어 뒤쫓게 했다. 조조는 연진 남쪽에서 치중과 말을 길에 풀어 미끼로 삼았고, 원소군이 짐을 빼앗느라 흩어진 순간 기병을 풀어 문추를 베었다. 원소의 두 명장이 잇달아 쓰러지자 원소군의 사기가 크게 꺾였다.',
      moves: [
        {
          faction: 'wei',
          route: ['baima', [114.5, 35.4], [114.3, 35.3]],
          kind: 'retreat',
          label: '백성과 치중 이동',
          size: 1,
          commanders: ['cao-cao'],
        },
        {
          faction: 'yuanshao',
          route: ['liyang', 'yanjin', [114.3, 35.3]],
          kind: 'advance',
          label: '문추·유비 추격',
          size: 2,
          commanders: ['wen-chou', 'liu-bei'],
          order: 1,
        },
      ],
      events: [
        { place: [114.3, 35.3], kind: 'battle', label: '문추 전사', faction: 'wei', order: 1 },
      ],
      people: ['cao-cao', 'wen-chou', 'liu-bei', 'guan-yu', 'xun-you'],
      notes: [
        {
          topic: '누가 문추를 베었나',
          novel: '관우가 세 합 만에 문추를 베어 안량에 이어 두 장수를 연달아 쓰러뜨린다.',
          history:
            '정사에는 조조의 기병이 원소군을 쳐부수는 와중에 문추가 죽었다고만 나온다. 관우가 베었다는 것은 연의의 창작이다.',
        },
      ],
    },
    {
      date: '200년',
      title: '관우의 천리행, 여남의 유비',
      chapter: '연의 26~28회',
      summary:
        '유비가 원소 진영에 있다는 소식을 들은 관우는 조조가 내린 재물과 벼슬을 봉해 두고 두 형수를 모시고 떠났다. 다섯 관문을 지나며 여섯 장수를 베고 황하를 건넜다. 한편 원소는 유비를 여남으로 보내 황건 잔당 유벽과 함께 조조의 뒤를 흔들게 했고, 조조는 조인을 보내 이를 막았다. 관우와 장비, 유비는 고성에서 다시 만났다.',
      moves: [
        {
          faction: 'shu',
          route: ['xuchang', 'luoyang', 'hulao', [114.45, 35.5]],
          kind: 'advance',
          label: '관우 천리행',
          size: 1,
          commanders: ['guan-yu'],
        },
        {
          faction: 'shu',
          route: ['ye', 'liyang', [114.6, 34.2], 'runan'],
          kind: 'advance',
          label: '유비, 여남으로',
          size: 1,
          commanders: ['liu-bei', 'sun-qian'],
          order: 1,
        },
        {
          faction: 'shu',
          route: [[114.45, 35.5], [114.9, 34.4], 'runan'],
          kind: 'advance',
          label: '관우, 유비를 찾아',
          size: 1,
          commanders: ['guan-yu', 'zhou-cang'],
          order: 1,
        },
        {
          faction: 'wei',
          route: ['xuchang', [114.4, 33.5], 'runan'],
          kind: 'raid',
          label: '조인 출격',
          size: 1,
          commanders: ['cao-ren'],
          order: 2,
        },
      ],
      events: [
        { place: 'luoyang', kind: 'info', label: '오관참육장', faction: 'shu' },
        { place: 'runan', kind: 'info', label: '도원 삼형제 재회', faction: 'shu', order: 1 },
      ],
      people: ['guan-yu', 'liu-bei', 'zhang-fei', 'sun-qian', 'zhou-cang', 'cao-ren'],
      notes: [
        {
          topic: '오관참육장',
          novel:
            '관우는 동령관·낙양·기수관·형양·활주의 다섯 관문을 지나며 공수·한복·맹탄·변희·왕식·진기 여섯 장수를 벤다.',
          history:
            '정사에는 관우가 받은 것을 모두 봉해 두고 떠났으며, 조조가 "각자 주인을 위한 것"이라며 쫓지 말라고 했다는 기록만 있다. 다섯 관문과 여섯 장수는 연의의 창작이고, 경로도 허창에서 하북으로 가는 길로는 크게 돌아간다.',
        },
      ],
    },
    {
      date: '200년 4월',
      title: '강동의 변수, 손책의 죽음',
      chapter: '연의 29회',
      summary:
        '조조와 원소가 대치하는 틈을 타 손책이 허도를 습격해 헌제를 맞아들이려 했다는 소문이 돌았다. 그러나 손책은 출병하기 전에 단도에서 사냥을 하다 옛 오군태수 허공의 식객에게 습격당해 죽었다. 열아홉 살의 손권이 뒤를 이었고, 강동은 한동안 내정을 다지는 데 힘을 쏟았다. 형주의 유표는 원소의 요청에 응하겠다고 하고도 끝내 움직이지 않았다.',
      moves: [
        {
          faction: 'wu',
          route: ['wu', 'dantu', [117.5, 33.0], 'xuchang'],
          kind: 'feint',
          label: '허도 습격 계획 (무산)',
          size: 2,
          commanders: ['sun-ce'],
        },
      ],
      events: [
        { place: 'dantu', kind: 'death', label: '손책 피습, 사망', faction: 'wu', order: 1 },
        { place: 'xiangyang', kind: 'info', label: '유표, 관망', faction: 'liubiao', order: 1 },
      ],
      people: ['sun-ce', 'sun-quan', 'zhou-yu', 'zhang-zhao', 'yu-ji', 'liu-biao', 'guo-jia'],
      notes: [
        {
          topic: '손책의 죽음',
          novel:
            '허공의 식객에게 입은 상처가 낫기도 전에 도사 우길을 처형했다가 그 원혼에 시달려 병세가 악화되어 죽는다.',
          history:
            '정사는 허공의 식객에게 습격당한 상처로 죽었다고 적는다. 우길 이야기는 배송지 주석에 인용된 『수신기』 등의 설화에서 나왔다. 곽가가 손책이 필부의 손에 죽을 것이라 예언했다는 이야기는 정사 곽가전에 있다.',
        },
      ],
    },
    {
      date: '200년 8~9월',
      title: '관도의 대치',
      chapter: '연의 30회',
      summary:
        '원소는 양무를 거쳐 관도 앞까지 진을 밀고 내려왔다. 흙산을 쌓고 망루에서 조조의 진영으로 화살을 퍼부었고, 조조는 발석거를 만들어 망루를 부쉈다. 원소가 땅굴을 파자 조조는 진영 안에 긴 참호를 파서 막았다. 원소는 업에서 오소로 군량을 실어 날랐고, 조조는 서황을 보내 원소의 군량 수레를 불태웠다. 그래도 조조의 군량은 바닥나 가 허도로 철수를 고민했으나, 순욱은 지금이 승부처라며 버티라고 답했다.',
      moves: [
        {
          faction: 'yuanshao',
          route: ['liyang', 'yangwu', [114.02, 34.86]],
          kind: 'advance',
          label: '원소 본군 남하',
          size: 3,
          commanders: ['yuan-shao', 'shen-pei'],
        },
        {
          faction: 'yuanshao',
          route: ['ye', 'liyang', 'wuchao'],
          kind: 'supply',
          label: '군량 수송',
          order: 1,
        },
        {
          faction: 'wei',
          route: ['guandu', [114.25, 34.95]],
          kind: 'raid',
          label: '서황, 군량 수레 습격',
          size: 1,
          commanders: ['xu-huang'],
          order: 1,
        },
      ],
      events: [
        { place: 'guandu', kind: 'siege', label: '흙산·땅굴 대 발석거', faction: 'yuanshao' },
        { place: 'xuchang', kind: 'info', label: '순욱 "버티십시오"', faction: 'wei', order: 1 },
      ],
      people: ['yuan-shao', 'shen-pei', 'cao-cao', 'xun-yu', 'xu-huang', 'liu-ye'],
      notes: [
        {
          topic: '발석거',
          novel:
            '유엽이 만든 발석거가 원소군의 망루를 부수자 원소군은 이를 벽력거라 부르며 두려워한다.',
          history:
            '정사 유엽전과 무제기에도 발석거를 만들어 망루를 부쉈고 원소군이 벽력거라 불렀다는 기록이 있다.',
        },
      ],
    },
    {
      date: '200년 10월',
      title: '허유의 투항, 오소 기습',
      chapter: '연의 30회',
      summary:
        '원소의 모사 허유가 자기 계책이 받아들여지지 않고 가족이 심배에게 붙잡히자 조조에게 달아났다. 허유는 순우경이 지키는 오소에 원소군의 군량이 쌓여 있다고 알렸다. 조조는 조홍에게 본진을 맡기고 직접 보병과 기병 5천을 이끌고 원소군의 깃발을 든 채 밤새 오소로 달려가 군량을 모두 불태웠다. 원소는 장합과 고람에게 조조의 본진을 치게 하고 오소에는 가벼운 기병만 보냈다.',
      moves: [
        {
          faction: 'yuanshao',
          route: [[114.02, 34.86], 'guandu'],
          kind: 'retreat',
          label: '허유 투항',
          size: 1,
          commanders: ['xu-you'],
        },
        {
          faction: 'wei',
          route: ['guandu', [114.3, 34.92], 'wuchao'],
          kind: 'raid',
          label: '조조 친정 5천',
          size: 2,
          commanders: ['cao-cao', 'xu-chu', 'zhang-liao'],
          order: 1,
        },
        {
          faction: 'yuanshao',
          route: [[114.02, 34.86], 'guandu'],
          kind: 'advance',
          label: '장합·고람, 본진 공격',
          size: 2,
          commanders: ['zhang-he', 'gao-lan'],
          order: 2,
        },
        {
          faction: 'yuanshao',
          route: [[114.02, 34.86], [114.25, 35.02], 'wuchao'],
          kind: 'raid',
          label: '오소 구원 경기병',
          size: 1,
          order: 2,
        },
      ],
      events: [
        { place: 'wuchao', kind: 'battle', label: '오소 군량 소각', faction: 'wei', order: 2 },
        { place: 'guandu', kind: 'siege', label: '조홍, 본진 사수', faction: 'wei', order: 2 },
      ],
      people: [
        'xu-you',
        'cao-cao',
        'chunyu-qiong',
        'xu-chu',
        'zhang-he',
        'gao-lan',
        'cao-hong',
        'guo-tu',
      ],
      notes: [
        {
          topic: '맨발로 맞은 허유',
          novel: '조조는 허유가 왔다는 말에 신발도 신지 않고 뛰어나와 맞이한다.',
          history:
            '배송지 주석이 인용한 『조만전』에 같은 장면이 있다. 원소군 깃발로 위장하고 말에 재갈을 물려 밤길을 간 것도 무제기와 그 주석에 나온다.',
        },
        {
          topic: '순우경의 최후',
          novel: '조조는 사로잡은 순우경의 귀와 코, 손가락을 베어 원소 진영으로 돌려보낸다.',
          history:
            '『조만전』에는 순우경의 코를 베었고, 조조가 그를 살려 두려 했으나 허유의 말을 듣고 죽였다고 나온다.',
        },
      ],
    },
    {
      date: '200년 10월',
      title: '원소군의 붕괴',
      chapter: '연의 30~31회',
      summary:
        '오소가 불탔다는 소식에 원소군은 동요했다. 곽도는 본진 공격에 실패한 책임을 장합에게 돌렸고, 이를 알게 된 장합과 고람은 무기를 불태우고 조조에게 투항했다. 원소군은 무너졌고, 원소는 원담과 함께 겨우 기병 8백만 거느린 채 황하를 건너 달아났다. 조조는 원소의 진영에서 자기 부하들이 원소와 주고받은 편지를 찾아냈지만 읽지 않고 모두 불태웠다.',
      moves: [
        {
          faction: 'yuanshao',
          route: [[114.02, 34.86], 'guandu'],
          kind: 'retreat',
          label: '장합·고람 투항',
          size: 2,
          commanders: ['zhang-he', 'gao-lan'],
        },
        {
          faction: 'yuanshao',
          route: [[114.02, 34.86], 'yangwu', 'liyang', 'ye'],
          kind: 'retreat',
          label: '원소 패주 (8백 기)',
          size: 1,
          commanders: ['yuan-shao', 'yuan-tan'],
          order: 1,
        },
        {
          faction: 'wei',
          route: ['guandu', 'yangwu', [114.4, 35.5]],
          kind: 'advance',
          label: '조조 추격',
          size: 2,
          commanders: ['cao-cao'],
          order: 1,
        },
      ],
      events: [
        { place: 'guandu', kind: 'surrender', label: '장합·고람 투항', faction: 'wei' },
        {
          place: 'liyang',
          kind: 'info',
          label: '원소, 황하를 건너 퇴각',
          faction: 'yuanshao',
          order: 1,
        },
      ],
      people: ['yuan-shao', 'yuan-tan', 'zhang-he', 'gao-lan', 'guo-tu', 'ju-shou', 'cao-cao'],
      notes: [
        {
          topic: '항복한 병사들',
          novel:
            '연의는 원소군의 피해를 짧게 다루고 저수가 끝까지 항복하지 않다 죽는 장면에 무게를 둔다.',
          history:
            '헌제기를 인용한 주석에는 조조가 거짓 항복을 의심해 항복한 원소군 병사 7~8만 명을 묻어 죽였다는 기록이 있다.',
        },
        {
          topic: '전풍의 죽음',
          novel:
            '패전 소식을 들은 전풍은 원소가 자신을 죽일 것을 예견하고, 결국 원소의 명으로 옥중에서 자결한다.',
          history:
            '정사도 원소가 패하고 돌아와 "전풍의 비웃음을 받게 되었다"며 그를 죽였다고 적는다.',
        },
      ],
    },
    {
      date: '201 ~ 207년',
      title: '창정에서 백랑산까지, 하북 평정',
      chapter: '연의 31~33회',
      summary:
        '원소는 이듬해 창정에서 다시 맞섰으나 크게 패했고, 202년 병으로 죽었다. 원담과 원상 형제가 후계를 두고 다투는 사이 조조는 204년 업을, 205년 남피를 함락했다. 원상과 원희는 오환으로 달아났으나, 조조는 207년 백랑산에서 오환을 무찔렀고 두 사람은 요동의 공손강에게 몸을 의탁했다가 목이 베였다. 하북 4주가 모두 조조의 손에 들어왔다.',
      moves: [
        {
          faction: 'wei',
          route: ['guandu', 'baima', 'cangting'],
          kind: 'advance',
          label: '창정 전투 (201)',
          size: 2,
          commanders: ['cao-cao'],
        },
        {
          faction: 'wei',
          route: ['cangting', 'liyang', 'ye'],
          kind: 'advance',
          label: '업 함락 (204)',
          size: 3,
          commanders: ['cao-cao'],
          order: 1,
        },
        {
          faction: 'wei',
          route: ['ye', 'nanpi'],
          kind: 'advance',
          label: '남피 함락 (205)',
          size: 2,
          order: 2,
        },
        {
          faction: 'yuanshao',
          route: ['ye', 'ji', 'bailang'],
          kind: 'retreat',
          label: '원상·원희 북으로',
          size: 1,
          commanders: ['yuan-shang', 'yuan-xi'],
          order: 2,
        },
        {
          faction: 'wei',
          route: ['nanpi', 'ji', 'bailang'],
          kind: 'raid',
          label: '오환 원정 (207)',
          size: 2,
          commanders: ['cao-cao', 'zhang-liao', 'guo-jia'],
          order: 3,
        },
        {
          faction: 'yuanshao',
          route: ['bailang', 'xiangping'],
          kind: 'retreat',
          label: '요동으로',
          size: 1,
          commanders: ['yuan-shang', 'yuan-xi'],
          order: 3,
        },
      ],
      events: [
        { place: 'cangting', kind: 'battle', label: '창정 대패 (201)', faction: 'wei' },
        {
          place: 'ye',
          kind: 'fall',
          label: '원소 사망(202), 업 함락(204)',
          faction: 'wei',
          order: 1,
        },
        { place: 'nanpi', kind: 'death', label: '원담 전사 (205)', faction: 'wei', order: 2 },
        { place: 'bailang', kind: 'battle', label: '백랑산, 답돈 전사', faction: 'wei', order: 3 },
        {
          place: 'xiangping',
          kind: 'death',
          label: '공손강, 원상·원희 참수',
          faction: 'liaodong',
          order: 3,
        },
      ],
      territory: { ji: 'wei', qing: 'wei', bing: 'wei', you: 'wei' },
      people: [
        'cao-cao',
        'yuan-shao',
        'yuan-tan',
        'yuan-shang',
        'yuan-xi',
        'shen-pei',
        'guo-jia',
        'zhang-liao',
        'gongsun-kang',
        'tadun',
      ],
      notes: [
        {
          topic: '창정 전투',
          novel: '원소는 30만 대군을 다시 모아 창정에 진을 치지만 정욱의 십면매복에 걸려 대패한다.',
          history:
            '정사에는 201년 조조가 창정에서 원소군을 깨뜨렸다는 짧은 기록만 있다. 십면매복은 연의의 창작이다.',
        },
        {
          topic: '곽가의 유계',
          novel:
            '병으로 죽은 곽가가 남긴 편지대로 조조가 요동을 공격하지 않고 기다리자, 공손강이 원상 형제의 목을 보내온다.',
          history:
            '정사 곽가전에도 조조가 요동을 급히 치지 않자 공손강이 원씨 형제를 베어 보냈다는 기록이 있다. 다만 곽가가 편지를 남겼다는 것은 연의의 각색이다.',
        },
      ],
    },
  ],
}
