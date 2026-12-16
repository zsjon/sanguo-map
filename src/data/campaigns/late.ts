import { ev, mv, note, T_220 } from '@/data/campaigns/helpers'
import type { Campaign } from '@/types/campaign'

export const LATE_CAMPAIGNS: Campaign[] = [
  {
    id: 'yiling',
    ko: '이릉대전',
    hanja: '夷陵之戰',
    period: '221 ~ 223년',
    year: 221,
    chapters: '연의 81~85회',
    place: 'yiling',
    summary:
      '관우의 원수를 갚으려 유비가 촉한의 대군을 이끌고 오를 쳤다. 젊은 대도독 육손은 수개월을 버티다 화공 한 번으로 7백 리에 걸친 유비의 진영을 불태웠고, 유비는 백제성에서 제갈량에게 뒤를 부탁하고 세상을 떠났다.',
    sides: [
      { faction: 'shu', label: '촉한군' },
      { faction: 'wu', label: '오군' },
    ],
    steps: [
      {
        date: '221년 7월',
        title: '유비의 동정',
        chapter: '연의 81~82회',
        summary:
          '황제에 오른 유비는 조운과 제갈량의 만류를 뿌리치고 동정을 결정했다. 출정을 앞두고 낭중의 장비가 부하 범강과 장달에게 살해되었고, 두 사람은 장비의 머리를 들고 오로 달아났다. 유비는 무현에서 오군을 깨뜨리며 장강을 따라 내려갔다. 손권은 육손을 대도독으로 세웠다.',
        moves: [
          mv('shu', ['chengdu', 'jiangzhou', 'baidi'], 'advance', '유비 친정', {
            size: 3,
            commanders: ['liu-bei', 'huang-quan', 'ma-liang'],
          }),
          mv('shu', ['baidi', [110.7, 31.0]], 'advance', '무현 돌파', { order: 1, size: 2 }),
          mv('wu', ['jiangling', 'yiling'], 'advance', '육손 대도독', {
            order: 1,
            size: 2,
            commanders: ['lu-xun', 'zhu-ran', 'han-dang'],
          }),
        ],
        events: [ev('langzhong', 'death', '장비, 부하에게 피살', 'shu')],
        territory: T_220,
        people: ['liu-bei', 'zhang-fei', 'zhao-yun', 'huang-quan', 'lu-xun', 'sun-quan'],
      },
      {
        date: '222년 1 ~ 6월',
        title: '수백 리의 진영',
        chapter: '연의 83회',
        summary:
          '유비는 무협에서 이릉까지 산길을 따라 수십 개의 영채를 잇달아 세웠다. 육손은 장수들의 불평에도 싸움에 응하지 않고 촉군이 지치기를 기다렸다. 황권은 장강 북쪽에서 위의 움직임을 막았다. 연의에서는 사마가가 이 무렵 감녕을 활로 쏘아 죽인다.',
        moves: [
          mv('shu', [[110.7, 31.0], [111.0, 30.85], 'yiling'], 'advance', '촉군 동진', {
            size: 3,
            commanders: ['liu-bei', 'feng-xi'],
          }),
          mv(
            'shu',
            [
              [110.8, 31.1],
              [111.3, 31.0],
            ],
            'advance',
            '황권, 강북 방비',
            { commanders: ['huang-quan'] },
          ),
          mv('shu', ['wuling', [111.0, 30.4]], 'advance', '무릉 만이 호응', {
            order: 1,
            commanders: ['sha-moke', 'ma-liang'],
          }),
        ],
        events: [ev('yiling', 'siege', '육손의 지구전', 'wu', 1)],
        people: ['liu-bei', 'lu-xun', 'huang-quan', 'sha-moke', 'gan-ning'],
        notes: [
          note(
            '감녕의 죽음',
            '병든 몸으로 출전한 감녕이 사마가의 화살에 맞아 죽는다.',
            '정사에는 감녕이 이릉 전투에 참전했다는 기록도, 죽은 해도 분명하지 않다. 사마가가 감녕을 쏘았다는 이야기는 연의의 창작이다.',
          ),
        ],
      },
      {
        date: '222년 윤6월',
        title: '화소연영',
        chapter: '연의 84회',
        summary:
          '여름이 되어 촉군이 숲속으로 진영을 옮기자 육손은 군사마다 띠풀 한 단씩을 들려 일제히 불을 놓았다. 40여 개의 영채가 무너지고 부동·풍습·장남·사마가가 전사했다. 유비는 겨우 백제성으로 달아났고, 길이 끊긴 황권은 위에 항복했다. 연의에서 육손은 추격하다 어복포의 석병팔진에 갇혀 길을 잃는다.',
        moves: [
          mv('wu', ['yiling', [111.0, 30.85]], 'raid', '육손 화공', {
            size: 3,
            commanders: ['lu-xun', 'zhu-ran'],
          }),
          mv('shu', [[111.0, 30.85], 'baidi'], 'retreat', '유비 패주', {
            order: 1,
            size: 2,
            commanders: ['liu-bei'],
          }),
          mv('shu', [[111.3, 31.0], [111.9, 31.6], 'xiangyang'], 'retreat', '황권, 위에 투항', {
            order: 1,
            commanders: ['huang-quan'],
          }),
        ],
        events: [
          ev([111.05, 30.8], 'battle', '화소연영, 부동·풍습 전사', 'wu'),
          ev([110.0, 31.02], 'info', '석병팔진', 'shu', 1),
        ],
        people: ['lu-xun', 'liu-bei', 'fu-tong', 'feng-xi', 'sha-moke', 'huang-quan', 'zhao-yun'],
        notes: [
          note(
            '석병팔진',
            '제갈량이 어복포에 돌로 쌓아 둔 팔진도가 육손을 가두고, 제갈량의 장인 황승언이 그를 이끌어 낸다.',
            '어복포의 팔진도 유적은 실재하며 정사에도 제갈량이 팔진도를 만들었다는 기록이 있다. 그러나 육손이 그 안에서 길을 잃었다는 이야기는 연의의 창작이다.',
          ),
        ],
      },
      {
        date: '223년 4월',
        title: '백제성 탁고',
        chapter: '연의 85회',
        summary:
          '백제성 영안궁에 머물던 유비는 병이 깊어지자 성도의 제갈량을 불렀다. "그대의 재능은 조비의 열 배이니, 아들이 보필할 만하면 돕고 그렇지 못하면 그대가 스스로 취하라"는 말을 남기고 예순셋에 세상을 떠났다.',
        moves: [
          mv('shu', ['chengdu', 'jiangzhou', 'baidi'], 'advance', '제갈량 달려오다', {
            commanders: ['zhuge-liang', 'li-yan'],
          }),
        ],
        events: [ev('baidi', 'death', '유비 붕어, 백제성 탁고', 'shu')],
        people: ['liu-bei', 'zhuge-liang', 'li-yan', 'liu-shan', 'zhao-yun'],
      },
    ],
  },
  {
    id: 'nanman',
    ko: '남만 정벌',
    hanja: '南征',
    period: '225년',
    year: 225,
    chapters: '연의 87~90회',
    place: 'lushui',
    summary:
      '유비가 죽은 뒤 남중의 호족과 이민족이 반란을 일으키자 제갈량이 직접 남쪽으로 내려갔다. 마속의 "마음을 치는 것이 으뜸"이라는 조언대로 맹획을 일곱 번 사로잡았다가 일곱 번 풀어 주어 진심으로 복종하게 했다.',
    sides: [
      { faction: 'shu', label: '촉한군' },
      { faction: 'nanman', label: '남만' },
    ],
    steps: [
      {
        date: '225년 3 ~ 5월',
        title: '세 갈래 남정',
        chapter: '연의 87회',
        summary:
          '제갈량은 직접 월수로 나아가고, 이회는 익주군(건녕)으로, 마충은 장가로 군을 나눴다. 반란을 일으킨 고정·옹개·주포는 제갈량의 이간책에 서로 의심하다 무너졌다.',
        moves: [
          mv('shu', ['chengdu', 'yuexi'], 'advance', '제갈량 본군', {
            size: 2,
            commanders: ['zhuge-liang', 'zhao-yun', 'wei-yan', 'ma-su'],
          }),
          mv('shu', ['chengdu', [103.4, 27.8], 'dianchi'], 'advance', '이회', {
            commanders: ['li-hui'],
          }),
          mv('shu', ['jiangzhou', [105.6, 27.0], [104.5, 25.8]], 'advance', '마충 (장가)', {
            commanders: ['ma-zhong'],
          }),
        ],
        events: [ev('yuexi', 'death', '고정·옹개 죽음', 'shu', 1)],
        territory: T_220,
        people: ['zhuge-liang', 'ma-su', 'li-hui', 'ma-zhong', 'gao-ding', 'yong-kai'],
        notes: [
          note(
            '마음을 쳐라',
            '마속이 "성을 치는 것은 하책이고 마음을 치는 것이 상책"이라고 조언한다.',
            '배송지 주석이 인용한 『양양기』에 같은 말이 실려 있다.',
          ),
        ],
      },
      {
        date: '225년 5월 ~ 가을',
        title: '노수를 건너, 칠종칠금',
        chapter: '연의 87~90회',
        summary:
          '한여름 독기가 오르는 노수를 건넌 제갈량은 맹획을 사로잡을 때마다 풀어 주었다. 맹획은 동생 맹우, 아내 축융, 목록대왕의 맹수 부대, 오과국 올돌골의 등갑군까지 끌어들였지만 모두 꺾였다. 일곱 번째로 풀려난 맹획은 "승상은 하늘의 위엄을 지녔다"며 다시는 배반하지 않겠다고 맹세했다.',
        moves: [
          mv('nanman', ['dianchi', 'lushui'], 'advance', '맹획', {
            size: 2,
            commanders: ['meng-huo', 'zhurong', 'meng-you'],
          }),
          mv('shu', ['yuexi', 'lushui'], 'advance', '노수 도하', {
            order: 1,
            size: 2,
            commanders: ['zhuge-liang', 'ma-dai'],
          }),
          mv('shu', ['lushui', [101.9, 25.6], 'dianchi'], 'advance', '남중 깊숙이', {
            order: 2,
            size: 2,
          }),
        ],
        events: [
          ev('lushui', 'battle', '칠종칠금', 'shu', 1),
          ev([101.95, 25.6], 'battle', '반사곡, 등갑군 화공', 'shu', 2),
          ev('dianchi', 'surrender', '맹획, 마음으로 복종', 'shu', 2),
        ],
        people: [
          'zhuge-liang',
          'meng-huo',
          'zhurong',
          'meng-you',
          'wutugu',
          'mulu',
          'duosi',
          'ma-dai',
        ],
        notes: [
          note(
            '칠종칠금',
            '제갈량이 맹획을 일곱 번 사로잡고 일곱 번 풀어 준다. 축융·목록대왕·올돌골 등 갖가지 남만 인물이 등장한다.',
            '정사 본문에는 칠종칠금이 없고, 배송지 주석이 인용한 『한진춘추』에 일곱 번 풀어 주었다는 기록이 있다. 축융·목록대왕·올돌골은 연의의 창작이다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'north1',
    ko: '제갈량의 1차 북벌',
    hanja: '第一次北伐',
    period: '227 ~ 228년',
    year: 228,
    chapters: '연의 91~96회',
    place: 'jieting',
    summary:
      '출사표를 올리고 한중으로 나아간 제갈량은 기산으로 출격해 세 군의 항복을 받고 강유를 얻었다. 그러나 마속이 가정에서 장합에게 대패하면서 북벌은 물거품이 되었고, 제갈량은 눈물을 머금고 마속을 베었다.',
    sides: [
      { faction: 'shu', label: '촉한군' },
      { faction: 'wei', label: '위군' },
    ],
    steps: [
      {
        date: '227 ~ 228년 봄',
        title: '출사표, 기산으로',
        chapter: '연의 91~93회',
        summary:
          '제갈량은 출사표를 올리고 한중에 주둔했다. 이듬해 봄 조운과 등지를 기곡으로 보내 미현을 노리는 척하게 하고, 자신은 기산으로 나아갔다. 남안·천수·안정 세 군이 호응했고, 천수의 강유가 제갈량의 계책에 넘어가 귀순했다.',
        moves: [
          mv('shu', ['chengdu', 'hanzhong'], 'advance', '한중 주둔', {
            size: 2,
            commanders: ['zhuge-liang'],
          }),
          mv('shu', ['hanzhong', [107.3, 33.8], 'mei'], 'feint', '조운·등지, 기곡 양동', {
            order: 1,
            commanders: ['zhao-yun', 'deng-zhi'],
          }),
          mv('shu', ['hanzhong', [106.0, 33.6], 'qishan'], 'advance', '제갈량, 기산으로', {
            order: 1,
            size: 3,
            commanders: ['zhuge-liang', 'wei-yan', 'ma-su'],
          }),
          mv('wei', ['changan', 'mei'], 'advance', '조진, 미현 방어', {
            order: 2,
            size: 2,
            commanders: ['cao-zhen'],
          }),
        ],
        events: [ev('jicheng', 'surrender', '강유 귀순, 세 군 호응', 'shu', 2)],
        territory: T_220,
        people: ['zhuge-liang', 'zhao-yun', 'deng-zhi', 'jiang-wei', 'cao-zhen', 'xiahou-mao'],
      },
      {
        date: '228년 1월',
        title: '사마의, 신성을 치다',
        chapter: '연의 94회',
        summary:
          '촉에 내응하려던 신성의 맹달은 사마의가 한 달은 걸릴 것이라 얕보았다. 그러나 사마의는 완에서 여드레 만에 달려와 성을 에워쌌고, 16일 만에 맹달의 목을 베었다.',
        moves: [
          mv('wei', ['wan', 'xincheng'], 'raid', '사마의 강행군', {
            size: 2,
            commanders: ['sima-yi'],
          }),
        ],
        events: [ev('xincheng', 'death', '맹달 참수', 'wei')],
        people: ['sima-yi', 'meng-da'],
      },
      {
        date: '228년 봄',
        title: '가정, 마속의 실책',
        chapter: '연의 95회',
        summary:
          '제갈량은 요충지 가정을 마속에게 맡겼다. 마속은 길목 대신 산 위에 진을 쳤고, 장합은 물길을 끊고 불을 놓아 마속을 크게 깨뜨렸다. 왕평만이 질서 있게 물러나 남은 군사를 수습했다.',
        moves: [
          mv('shu', ['qishan', 'jieting'], 'advance', '마속·왕평', {
            commanders: ['ma-su', 'wang-ping'],
          }),
          mv('wei', ['changan', [107.2, 34.6], 'jieting'], 'advance', '장합 5만', {
            order: 1,
            size: 2,
            commanders: ['zhang-he'],
          }),
        ],
        events: [ev('jieting', 'battle', '가정 대패', 'wei', 1)],
        people: ['ma-su', 'wang-ping', 'zhang-he', 'zhuge-liang'],
      },
      {
        date: '228년',
        title: '퇴각과 읍참마속',
        chapter: '연의 95~96회',
        summary:
          '가정을 잃자 제갈량은 전군을 한중으로 물렸다. 연의에서는 서성에 남은 제갈량이 성문을 열고 성루에서 거문고를 타는 공성계로 사마의의 15만 대군을 물리친다. 한중으로 돌아온 제갈량은 마속을 베고 스스로 벼슬을 세 등급 낮췄다.',
        moves: [
          mv('shu', ['qishan', [106.0, 33.6], 'hanzhong'], 'retreat', '촉군 퇴각', {
            size: 2,
            commanders: ['zhuge-liang'],
          }),
          mv('shu', ['mei', [107.3, 33.8], 'hanzhong'], 'retreat', '조운 철수', {
            commanders: ['zhao-yun'],
          }),
        ],
        events: [
          ev([105.75, 34.2], 'info', '공성계 (연의)', 'shu'),
          ev('hanzhong', 'death', '읍참마속', 'shu', 1),
        ],
        people: ['zhuge-liang', 'ma-su', 'sima-yi', 'zhao-yun'],
        notes: [
          note(
            '공성계',
            '제갈량이 성문을 활짝 열고 거문고를 타자, 복병을 의심한 사마의가 물러난다.',
            '이때 사마의는 형주 방면에 있었다. 공성계는 배송지 주석이 인용한 곽충의 이야기에서 나왔는데, 배송지 스스로 사실이 아니라고 반박했다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'shiting',
    ko: '석정 전투',
    hanja: '石亭之戰',
    period: '228년',
    year: 228,
    chapters: '연의 96회',
    place: 'shiting',
    summary:
      '오의 파양태수 주방이 머리카락을 잘라 가며 거짓 항복을 꾸미자, 위의 대사마 조휴가 10만 대군을 이끌고 깊숙이 들어왔다가 육손에게 크게 졌다.',
    sides: [
      { faction: 'wu', label: '오군' },
      { faction: 'wei', label: '위군' },
    ],
    steps: [
      {
        date: '228년 5 ~ 8월',
        title: '주방의 거짓 항복',
        chapter: '연의 96회',
        summary:
          '주방은 조휴에게 일곱 통의 편지를 보내 항복하겠다고 했고, 위의 사자 앞에서 머리카락을 잘라 믿음을 샀다. 조휴는 10만 대군을 이끌고 환성 방면으로 내려왔다. 손권은 육손을 대도독으로 삼고 주환과 전종을 좌우 장수로 붙였다.',
        moves: [
          mv('wei', ['shouchun', 'hefei', [116.85, 31.15]], 'advance', '조휴 10만', {
            size: 3,
            commanders: ['cao-xiu'],
          }),
          mv('wu', ['wuchang', 'wancheng', [116.6, 30.85]], 'advance', '육손·주환·전종', {
            order: 1,
            size: 2,
            commanders: ['lu-xun', 'zhu-huan', 'quan-cong'],
          }),
        ],
        events: [ev('wancheng', 'info', '주방, 머리카락을 자르다', 'wu')],
        territory: T_220,
        people: ['zhou-fang', 'cao-xiu', 'lu-xun', 'zhu-huan', 'quan-cong'],
      },
      {
        date: '228년 8월',
        title: '석정의 대패',
        chapter: '연의 96회',
        summary:
          '속은 것을 알면서도 대군만 믿고 나아간 조휴는 석정에서 세 방향으로 협공을 받아 크게 졌다. 가규가 달려와 퇴로를 열어 주어 겨우 전멸을 면했다. 조휴는 부끄러움과 등창으로 얼마 뒤 죽었다.',
        moves: [
          mv('wu', [[116.6, 30.85], 'shiting'], 'raid', '좌우 협공', {
            size: 3,
            commanders: ['lu-xun', 'zhu-huan', 'quan-cong'],
          }),
          mv('wei', ['shiting', 'hefei'], 'retreat', '조휴 패주', {
            order: 1,
            size: 2,
            commanders: ['cao-xiu'],
          }),
          mv('wei', ['shouchun', [116.9, 31.25]], 'advance', '가규 구원', {
            order: 1,
            commanders: ['jia-kui'],
          }),
        ],
        events: [ev('shiting', 'battle', '조휴 대패', 'wu')],
        people: ['cao-xiu', 'jia-kui', 'lu-xun', 'zhou-fang'],
        notes: [
          note(
            '일곱 통의 편지',
            '주방이 거짓 항복 편지를 보내고 머리카락을 잘라 조휴를 믿게 한다.',
            '정사 주방전에 머리카락을 잘라 사죄한 일과 일곱 통의 거짓 편지 전문이 그대로 실려 있다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'chencang',
    ko: '진창 공방과 3차 북벌',
    hanja: '陳倉之戰',
    period: '228 ~ 229년',
    year: 228,
    chapters: '연의 97~98회',
    place: 'chencang',
    summary:
      '석정에서 위가 크게 진 틈을 타 제갈량이 다시 산관을 넘었지만, 학소가 지키는 작은 진창성을 끝내 넘지 못했다. 이듬해에는 무도와 음평 두 군을 얻는 데 그쳤다.',
    sides: [
      { faction: 'shu', label: '촉한군' },
      { faction: 'wei', label: '위군' },
    ],
    steps: [
      {
        date: '228년 12월',
        title: '학소의 진창성',
        chapter: '연의 97회',
        summary:
          '제갈량은 수만 대군으로 진창을 에워쌌다. 학소는 1천여 명으로 운제는 불화살로, 충차는 돌절구로, 땅굴은 성 안의 참호로 막아 내며 20여 일을 버텼다. 군량이 떨어진 제갈량이 물러나자 뒤쫓던 왕쌍은 매복에 걸려 죽었다.',
        moves: [
          mv('shu', ['hanzhong', [106.9, 33.9], 'chencang'], 'advance', '촉군, 산관을 넘다', {
            size: 3,
            commanders: ['zhuge-liang', 'wei-yan'],
          }),
          mv('shu', ['chencang', [106.9, 33.9], 'hanzhong'], 'retreat', '군량이 떨어져 퇴각', {
            order: 1,
            size: 2,
          }),
          mv('wei', ['chencang', [107.0, 34.05]], 'raid', '왕쌍 추격', {
            order: 1,
            commanders: ['wang-shuang'],
          }),
        ],
        events: [
          ev('chencang', 'siege', '학소, 20여 일 사수', 'wei'),
          ev([107.0, 34.05], 'death', '왕쌍 전사', 'shu', 1),
        ],
        territory: T_220,
        people: ['zhuge-liang', 'hao-zhao', 'wang-shuang', 'wei-yan'],
      },
      {
        date: '229년 봄',
        title: '무도·음평 평정',
        chapter: '연의 98회',
        summary:
          '제갈량은 진식을 보내 무도와 음평을 치게 했다. 위의 곽회가 구원하러 오자 제갈량이 직접 건위로 나아가 길을 막았고, 곽회는 물러났다. 두 군이 촉한의 땅이 되었고 제갈량은 승상 자리를 되찾았다.',
        moves: [
          mv('shu', ['hanzhong', [105.6, 33.4], 'yinping'], 'advance', '진식, 무도·음평으로', {
            size: 2,
          }),
          mv('wei', ['jicheng', [105.0, 33.7]], 'advance', '곽회 구원', {
            commanders: ['guo-huai'],
          }),
          mv('shu', ['hanzhong', [105.6, 33.5]], 'advance', '제갈량, 건위로', {
            order: 1,
            size: 2,
            commanders: ['zhuge-liang'],
          }),
          mv('wei', [[105.0, 33.7], 'jicheng'], 'retreat', '곽회 퇴각', {
            order: 2,
            commanders: ['guo-huai'],
          }),
        ],
        events: [ev('yinping', 'fall', '무도·음평 평정', 'shu', 2)],
        people: ['zhuge-liang', 'guo-huai'],
      },
    ],
  },
  {
    id: 'wuzhang',
    ko: '오장원',
    hanja: '五丈原',
    period: '231 ~ 234년',
    year: 231,
    chapters: '연의 99~104회',
    place: 'wuzhang',
    summary:
      '목우와 유마로 군량 문제를 풀어 보려던 제갈량은 마지막 북벌에서 오장원에 둔전을 치고 사마의와 백여 일을 대치했다. 사마의는 끝까지 싸움에 응하지 않았고, 제갈량은 진중에서 병으로 쓰러졌다.',
    sides: [
      { faction: 'shu', label: '촉한군' },
      { faction: 'wei', label: '위군' },
      { faction: 'wu', label: '오군' },
    ],
    steps: [
      {
        date: '231년',
        title: '기산과 장합의 최후',
        chapter: '연의 99~101회',
        summary:
          '제갈량은 다시 기산으로 나와 사마의와 맞섰다. 군량 수송을 맡은 이엄이 일을 그르치고 거짓 조서로 철군을 재촉하자 제갈량은 물러났다. 뒤쫓던 장합은 목문도에서 매복에 걸려 화살에 맞아 죽었다.',
        moves: [
          mv('shu', ['hanzhong', [105.8, 33.7], 'qishan'], 'advance', '제갈량, 기산으로', {
            size: 3,
            commanders: ['zhuge-liang'],
          }),
          mv('wei', ['changan', [106.3, 34.35]], 'advance', '사마의·장합', {
            size: 3,
            commanders: ['sima-yi', 'zhang-he'],
          }),
          mv('shu', ['qishan', [105.9, 33.75], 'hanzhong'], 'retreat', '군량 부족, 퇴각', {
            order: 1,
            size: 2,
          }),
          mv(
            'wei',
            [
              [106.3, 34.35],
              [105.95, 33.85],
            ],
            'raid',
            '장합 추격',
            { order: 1, commanders: ['zhang-he'] },
          ),
        ],
        events: [ev([105.95, 33.85], 'death', '목문도, 장합 전사', 'shu', 1)],
        territory: T_220,
        people: ['zhuge-liang', 'sima-yi', 'zhang-he', 'li-yan'],
      },
      {
        date: '234년 2 ~ 8월',
        title: '오장원 대치',
        chapter: '연의 102~103회',
        summary:
          '제갈량은 사곡을 지나 오장원에 진을 치고 백성들 사이에 둔전을 일구었다. 사마의는 위수 남쪽에 진을 굳게 지킬 뿐 싸우지 않았고, 제갈량이 여자 옷과 머리 장식을 보내 조롱해도 꿈쩍하지 않았다. 동쪽에서는 손권이 합비 신성을 쳤으나 위 명제의 친정에 물러났다.',
        moves: [
          mv('shu', ['hanzhong', [107.5, 33.85], 'wuzhang'], 'advance', '제갈량, 사곡으로', {
            size: 3,
            commanders: ['zhuge-liang', 'wei-yan', 'jiang-wei'],
          }),
          mv('wei', ['changan', [107.75, 34.32]], 'advance', '사마의, 위수 남쪽', {
            size: 3,
            commanders: ['sima-yi', 'guo-huai'],
          }),
          mv('wu', ['jianye', 'ruxu', 'hefei'], 'advance', '손권, 합비 신성 공격', {
            order: 1,
            size: 2,
            commanders: ['sun-quan'],
          }),
        ],
        events: [
          ev([107.75, 34.32], 'info', '여자 옷을 보내 도발하다', 'shu', 1),
          ev('hefei', 'siege', '오, 합비 신성 공격', 'wu', 1),
        ],
        people: ['zhuge-liang', 'sima-yi', 'wei-yan', 'jiang-wei', 'sun-quan', 'cao-rui'],
      },
      {
        date: '234년 8월',
        title: '추풍오장원',
        chapter: '연의 103~105회',
        summary:
          '연의에서 제갈량은 상방곡으로 사마의 부자를 끌어들여 불을 놓지만 갑작스러운 비에 실패한다. 병이 깊어진 제갈량은 북두칠성에 수명을 비는 제사를 올리다 위연이 등불을 꺼뜨리는 바람에 뜻을 이루지 못하고 쉰넷에 세상을 떠났다. 사마의가 뒤쫓다 수레 위의 제갈량 목상을 보고 달아나자 "죽은 제갈량이 산 중달을 쫓았다"는 말이 생겼다. 퇴각하던 길에 양의와 다툰 위연은 마대에게 베였다.',
        moves: [
          mv('wei', [[107.75, 34.32], 'wuzhang'], 'advance', '사마의 추격', {
            order: 1,
            size: 2,
            commanders: ['sima-yi'],
          }),
          mv('shu', ['wuzhang', [107.5, 33.85], 'hanzhong'], 'retreat', '촉군 퇴각', {
            order: 1,
            size: 2,
            commanders: ['yang-yi', 'jiang-wei'],
          }),
        ],
        events: [
          ev('wuzhang', 'death', '제갈량 병사', 'shu'),
          ev([107.55, 34.05], 'info', '죽은 공명이 산 중달을 쫓다', 'shu', 1),
          ev('hanzhong', 'death', '위연, 마대에게 참수', 'shu', 2),
        ],
        people: ['zhuge-liang', 'sima-yi', 'wei-yan', 'yang-yi', 'ma-dai', 'jiang-wei', 'fei-yi'],
        notes: [
          note(
            '상방곡과 칠성등',
            '상방곡 화공이 비 때문에 실패하고, 수명을 늘리는 칠성등 제사가 위연 때문에 깨진다.',
            '둘 다 연의의 창작이다. "죽은 제갈이 산 중달을 달아나게 했다"는 말은 배송지 주석의 『한진춘추』에 백성들의 속담으로 실려 있다.',
          ),
        ],
      },
    ],
  },
]
