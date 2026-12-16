import { ev, mv, note, T_220, T_265 } from '@/data/campaigns/helpers'
import type { Campaign } from '@/types/campaign'

export const END_CAMPAIGNS: Campaign[] = [
  {
    id: 'liaodong',
    ko: '사마의의 요동 정벌',
    hanja: '遼東之役',
    period: '238년',
    year: 238,
    chapters: '연의 106회',
    place: 'xiangping',
    summary:
      '스스로 연왕을 칭한 요동의 공손연을 치기 위해 사마의가 4만 군사로 천 리 길을 원정했다. 사마의는 요수의 방어선을 돌아 곧장 양평을 에워쌌고, 장마가 그치자 성을 함락했다.',
    sides: [
      { faction: 'wei', label: '사마의' },
      { faction: 'liaodong', label: '공손연' },
    ],
    steps: [
      {
        date: '238년 1 ~ 6월',
        title: '천 리 원정',
        chapter: '연의 106회',
        summary:
          '사마의는 가는 데 백 일, 싸우는 데 백 일, 돌아오는 데 백 일, 쉬는 데 60일이면 된다고 장담하고 낙양을 떠났다. 공손연은 요수에 긴 방어선을 쳤지만, 사마의는 그쪽을 치는 척하다 방향을 돌려 곧장 근거지 양평으로 향했다.',
        moves: [
          mv(
            'wei',
            ['luoyang', 'ye', 'ji', [121.3, 40.9], [122.35, 41.15]],
            'advance',
            '사마의 4만',
            { size: 3, commanders: ['sima-yi'] },
          ),
          mv('liaodong', ['xiangping', [122.45, 41.05]], 'advance', '요수 방어선', {
            commanders: ['gongsun-yuan'],
          }),
          mv('wei', [[122.35, 41.15], [122.7, 41.35], 'xiangping'], 'raid', '양평으로 직행', {
            order: 1,
            size: 2,
          }),
        ],
        events: [ev([122.45, 41.05], 'info', '방어선을 돌아가다', 'wei', 1)],
        territory: T_220,
        people: ['sima-yi', 'gongsun-yuan'],
      },
      {
        date: '238년 8월',
        title: '양평 함락',
        chapter: '연의 106회',
        summary:
          '한 달 넘게 이어진 장마가 그치자 사마의는 흙산을 쌓고 성을 맹렬히 몰아쳤다. 굶주린 성에서 공손연은 아들과 함께 포위를 뚫고 달아나다 붙잡혀 목이 베였다. 사마의는 성 안의 열다섯 살 이상 남자를 모두 죽였다.',
        moves: [
          mv('liaodong', ['xiangping', [123.4, 41.45]], 'retreat', '공손연 탈출', {
            commanders: ['gongsun-yuan'],
          }),
        ],
        events: [
          ev('xiangping', 'fall', '양평 함락', 'wei'),
          ev([123.4, 41.45], 'death', '공손연 참수', 'wei', 1),
        ],
        territory: { you: 'wei' },
        people: ['sima-yi', 'gongsun-yuan'],
      },
    ],
  },
  {
    id: 'gaopingling',
    ko: '고평릉 정변',
    hanja: '高平陵之變',
    period: '249년',
    year: 249,
    chapters: '연의 106~107회',
    place: 'luoyang',
    summary:
      '병든 척 몸을 낮추던 사마의가 조상 형제가 황제를 모시고 성을 비운 틈에 낙양을 장악했다. 조상은 싸우지 않고 항복했다가 일족이 몰살되었고, 이로써 위의 실권은 사마씨에게 넘어갔다.',
    sides: [
      { faction: 'jin', label: '사마의' },
      { faction: 'wei', label: '조상' },
    ],
    steps: [
      {
        date: '249년 1월',
        title: '조상의 외출과 사마의의 거병',
        chapter: '연의 106~107회',
        summary:
          '사마의는 문병 온 이승 앞에서 죽을 흘리고 말을 잘못 알아듣는 척해 조상을 방심하게 했다. 조상 형제가 황제 조방을 모시고 고평릉으로 성묘를 떠나자, 사마의는 태후의 명을 받아 성문을 닫고 낙수의 부교를 막았다. 환범이 성을 빠져나가 조상에게 허도로 가서 싸우라고 권했지만, 조상은 "부귀한 늙은이로 살면 그만"이라며 항복했다.',
        moves: [
          mv('wei', ['luoyang', [112.42, 34.55]], 'advance', '조상, 고평릉 성묘', {
            size: 2,
            commanders: ['cao-shuang', 'cao-fang'],
          }),
          mv('jin', ['luoyang', [112.55, 34.66]], 'raid', '사마의, 낙수 부교 장악', {
            order: 1,
            size: 2,
            commanders: ['sima-yi', 'sima-shi', 'jiang-ji'],
          }),
          mv('wei', [[112.42, 34.55], 'luoyang'], 'retreat', '조상 귀환, 항복', {
            order: 2,
            commanders: ['cao-shuang'],
          }),
        ],
        events: [
          ev('luoyang', 'info', '사마의, 낙양 장악', 'jin', 1),
          ev([112.8, 34.8], 'death', '조상·하안 일족 처형', 'jin', 2),
        ],
        territory: T_220,
        people: [
          'sima-yi',
          'sima-shi',
          'sima-zhao',
          'cao-shuang',
          'he-yan',
          'jiang-ji',
          'cao-fang',
        ],
        notes: [
          note(
            '꾀병',
            '사마의가 이승 앞에서 귀먹고 정신이 흐린 노인 행세를 한다.',
            '배송지 주석이 인용한 『위말전』에 같은 장면이 실려 있다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'dongxing',
    ko: '동흥 전투',
    hanja: '東興之戰',
    period: '252년',
    year: 252,
    chapters: '연의 108회',
    place: 'dongxing',
    summary:
      '손권이 죽은 틈을 타 위가 세 갈래로 오를 쳤다. 오의 제갈각은 동흥의 제방에서 정봉 등을 앞세워 눈보라 속에 술판을 벌이던 위군을 덮쳐 크게 이겼다.',
    sides: [
      { faction: 'wu', label: '제갈각' },
      { faction: 'wei', label: '위군' },
    ],
    steps: [
      {
        date: '252년 12월',
        title: '눈 속의 기습',
        chapter: '연의 108회',
        summary:
          '위는 호준과 제갈탄에게 7만을 주어 동흥의 제방을 치게 했다. 제갈각이 4만으로 구원에 나섰고, 정봉은 3천 명에게 갑옷을 벗고 짧은 칼만 들게 해 눈보라 속에 언덕을 올랐다. 술에 취해 있던 위군은 무너졌고, 다리가 끊겨 물에 빠져 죽은 자가 수만에 이르렀다.',
        moves: [
          mv('wei', ['hefei', [117.75, 31.7]], 'advance', '호준·제갈탄 7만', {
            size: 3,
            commanders: ['zhuge-dan'],
          }),
          mv('wu', ['jianye', 'ruxu', 'dongxing'], 'advance', '제갈각 4만', {
            size: 2,
            commanders: ['zhuge-ke', 'ding-feng'],
          }),
          mv('wu', ['dongxing', [117.75, 31.7]], 'raid', '정봉, 눈 속의 기습', {
            order: 1,
            commanders: ['ding-feng'],
          }),
        ],
        events: [ev([117.75, 31.7], 'battle', '동흥 대승', 'wu', 1)],
        territory: T_220,
        people: ['zhuge-ke', 'ding-feng', 'zhuge-dan', 'sima-shi'],
      },
    ],
  },
  {
    id: 'huainan',
    ko: '회남 삼반',
    hanja: '淮南三叛',
    period: '251 ~ 258년',
    year: 251,
    chapters: '연의 107~112회',
    place: 'shouchun',
    summary:
      '사마씨가 위의 실권을 쥐자 수춘을 지키던 장수들이 세 번에 걸쳐 들고일어났다. 왕릉, 관구검과 문흠, 제갈탄이 차례로 무너졌고, 그때마다 사마씨의 권력은 더 단단해졌다.',
    sides: [
      { faction: 'jin', label: '사마씨' },
      { faction: 'wei', label: '반사마 세력' },
      { faction: 'wu', label: '오의 원군' },
    ],
    steps: [
      {
        date: '251년',
        title: '왕릉의 난',
        chapter: '연의 107회',
        summary:
          '태위 왕릉은 초왕 조표를 황제로 세우려 했으나, 사마의가 배를 타고 급히 내려오자 싸워 보지도 못하고 항복했다가 독을 마시고 죽었다.',
        moves: [
          mv('jin', ['luoyang', 'xuchang', 'shouchun'], 'raid', '사마의 동정', {
            size: 2,
            commanders: ['sima-yi'],
          }),
        ],
        events: [ev('shouchun', 'death', '왕릉 자결', 'jin', 0)],
        territory: T_220,
        people: ['sima-yi'],
      },
      {
        date: '255년',
        title: '관구검·문흠의 난',
        chapter: '연의 110회',
        summary:
          '관구검과 문흠이 황제를 폐위한 사마사를 치겠다며 일어났다. 눈에 혹을 떼어 낸 지 얼마 안 된 사마사가 직접 나섰다. 문흠의 아들 문앙은 밤중에 홀로 사마사의 진영을 들이쳤고, 놀란 사마사는 눈알이 튀어나왔다. 반란군은 흩어져 관구검은 죽고 문흠 부자는 오로 달아났다. 사마사는 허창에서 숨을 거두었다.',
        moves: [
          mv('wei', ['shouchun', [115.8, 33.05]], 'advance', '관구검·문흠', {
            size: 2,
            commanders: ['guanqiu-jian', 'wen-qin'],
          }),
          mv('jin', ['luoyang', 'xuchang', [115.5, 33.1]], 'advance', '사마사 친정', {
            size: 3,
            commanders: ['sima-shi', 'deng-ai'],
          }),
          mv(
            'wei',
            [
              [115.8, 33.05],
              [115.55, 33.12],
            ],
            'raid',
            '문앙 야습',
            { order: 1, commanders: ['wen-yang'] },
          ),
          mv('wei', [[115.8, 33.05], 'shouchun', 'jianye'], 'retreat', '문흠 부자, 오로', {
            order: 2,
            commanders: ['wen-qin', 'wen-yang'],
          }),
        ],
        events: [
          ev([115.55, 33.12], 'battle', '문앙, 사마사 진영 돌파', 'wei', 1),
          ev('xuchang', 'death', '사마사 병사', 'jin', 2),
        ],
        people: ['guanqiu-jian', 'wen-qin', 'wen-yang', 'sima-shi', 'sima-zhao', 'deng-ai'],
      },
      {
        date: '257 ~ 258년',
        title: '제갈탄의 난',
        chapter: '연의 111~112회',
        summary:
          '제갈탄이 수춘에서 일어나 오에 아들을 인질로 보내고 구원을 청했다. 오는 문흠과 전단 등을 보냈지만, 사마소는 황제와 태후까지 데리고 26만 대군으로 수춘을 겹겹이 에워쌌다. 성 안의 전씨들이 항복하고, 다툼 끝에 제갈탄이 문흠을 죽이자 문앙도 성을 넘어 투항했다. 수춘은 함락되었고 제갈탄의 부하 수백 명은 끝까지 항복하지 않고 죽었다.',
        moves: [
          mv('wu', ['jianye', 'hefei', 'shouchun'], 'advance', '오 원군', {
            size: 2,
            commanders: ['wen-qin'],
          }),
          mv('jin', ['luoyang', 'xuchang', 'shouchun'], 'advance', '사마소 26만', {
            size: 3,
            commanders: ['sima-zhao', 'jia-chong'],
          }),
        ],
        events: [
          ev('shouchun', 'siege', '수춘 포위', 'jin'),
          ev([116.9, 32.45], 'death', '수춘 함락, 제갈탄 참수', 'jin', 1),
        ],
        people: ['zhuge-dan', 'wen-qin', 'wen-yang', 'sima-zhao', 'jia-chong'],
      },
    ],
  },
  {
    id: 'jiangwei',
    ko: '강유의 북벌',
    hanja: '姜維北伐',
    period: '255 ~ 262년',
    year: 255,
    chapters: '연의 107~115회',
    place: 'didao',
    summary:
      '제갈량의 뜻을 이은 강유는 여러 차례 북벌에 나섰다. 적도에서 큰 승리를 거두기도 했지만 단곡에서 등애에게 크게 졌고, 나라 안에서는 환관 황호의 견제를 받아 답중으로 물러났다.',
    sides: [
      { faction: 'shu', label: '강유' },
      { faction: 'wei', label: '위군' },
    ],
    steps: [
      {
        date: '255년',
        title: '적도의 대승',
        chapter: '연의 110~111회',
        summary:
          '강유는 하후패와 함께 북쪽으로 나아가 조서 강변에서 옹주자사 왕경을 크게 깨뜨렸다. 왕경은 적도성으로 달아나 농성했고, 진태와 등애가 구원하러 오자 강유는 물러났다.',
        moves: [
          mv('shu', ['hanzhong', [104.5, 34.5], 'didao'], 'advance', '강유·하후패', {
            size: 2,
            commanders: ['jiang-wei', 'xiahou-ba'],
          }),
          mv('wei', ['jicheng', 'didao'], 'advance', '왕경', { size: 2 }),
          mv('wei', ['changan', 'jicheng', [104.3, 35.2]], 'advance', '진태·등애 구원', {
            order: 1,
            size: 2,
            commanders: ['chen-tai', 'deng-ai'],
          }),
        ],
        events: [ev('didao', 'battle', '왕경 대패', 'shu')],
        territory: T_220,
        people: ['jiang-wei', 'xiahou-ba', 'chen-tai', 'deng-ai'],
      },
      {
        date: '256년',
        title: '단곡의 패배',
        chapter: '연의 111회',
        summary:
          '강유는 진서장군 호제와 상규에서 만나기로 했으나 호제가 오지 않았다. 홀로 싸우던 강유는 단곡에서 등애에게 크게 지고 많은 장병을 잃었다.',
        moves: [
          mv('shu', ['qishan', 'duangu'], 'advance', '강유', {
            size: 2,
            commanders: ['jiang-wei'],
          }),
          mv('wei', ['jicheng', 'duangu'], 'raid', '등애', {
            order: 1,
            size: 2,
            commanders: ['deng-ai'],
          }),
          mv('shu', ['duangu', [105.6, 33.8], 'hanzhong'], 'retreat', '강유 패주', { order: 2 }),
        ],
        events: [ev('duangu', 'battle', '단곡 대패', 'wei', 1)],
        people: ['jiang-wei', 'deng-ai'],
      },
      {
        date: '262년',
        title: '답중으로',
        chapter: '연의 115회',
        summary:
          '거듭된 북벌로 나라가 지치자 조정의 비판이 커졌고, 환관 황호는 강유를 몰아내려 했다. 화를 피하려 강유는 답중에 머물며 둔전을 일구었다.',
        moves: [
          mv('shu', ['hanzhong', [104.3, 33.8]], 'retreat', '강유, 답중 둔전', {
            commanders: ['jiang-wei'],
          }),
        ],
        events: [ev('chengdu', 'info', '황호의 전횡', 'shu')],
        people: ['jiang-wei', 'huang-hao', 'liu-shan'],
      },
    ],
  },
  {
    id: 'shu-fall',
    ko: '촉한의 멸망',
    hanja: '蜀漢滅亡',
    period: '263 ~ 264년',
    year: 263,
    chapters: '연의 116~119회',
    place: 'mianzhu',
    summary:
      '사마소가 종회와 등애를 보내 촉을 쳤다. 강유가 검각에서 종회를 막는 사이 등애가 음평의 험한 샛길로 돌아 성도 앞에 나타났고, 유선은 항복했다. 그 뒤 종회와 강유의 반란마저 실패하며 촉한은 완전히 사라졌다.',
    sides: [
      { faction: 'wei', label: '위군' },
      { faction: 'shu', label: '촉한군' },
    ],
    steps: [
      {
        date: '263년 8 ~ 9월',
        title: '세 갈래 남정',
        chapter: '연의 116~117회',
        summary:
          '종회는 10만 대군으로 사곡과 낙곡을 넘어 한중으로 들어갔다. 등애는 답중의 강유를 붙잡아 두고, 제갈서는 퇴로를 끊으려 했다. 강유는 포위를 뚫고 검각으로 물러나 종회를 막았다. 양안관에서는 부첨이 장서의 배신으로 성을 잃고 전사했다.',
        moves: [
          mv('wei', ['changan', [107.5, 33.8], 'hanzhong'], 'advance', '종회 10만', {
            size: 3,
            commanders: ['zhong-hui', 'wei-guan'],
          }),
          mv('wei', ['jicheng', [104.3, 33.8]], 'advance', '등애 3만', {
            size: 2,
            commanders: ['deng-ai'],
          }),
          mv('shu', [[104.3, 33.8], [105.1, 33.0], 'jiange'], 'retreat', '강유, 검각으로', {
            order: 1,
            size: 2,
            commanders: ['jiang-wei'],
          }),
        ],
        events: [
          ev('yangping', 'fall', '양안관 함락, 부첨 전사', 'wei', 1),
          ev('jiange', 'siege', '검각 대치', 'shu', 1),
        ],
        territory: T_220,
        people: ['zhong-hui', 'deng-ai', 'jiang-wei', 'fu-qian', 'liao-hua', 'zhang-yi'],
      },
      {
        date: '263년 10월',
        title: '음평의 샛길',
        chapter: '연의 117회',
        summary:
          '등애는 음평에서 사람이 다니지 않는 7백여 리의 산길을 뚫었다. 길이 끊긴 마천령에서는 담요로 몸을 감싸고 비탈을 굴러 내려갔다. 갑작스러운 위군의 출현에 강유성의 마막은 싸우지도 않고 항복했다.',
        moves: [
          mv('wei', ['yinping', [104.75, 32.4], [104.55, 31.85]], 'raid', '등애, 음평 샛길', {
            size: 2,
            commanders: ['deng-ai', 'deng-zhong'],
          }),
        ],
        events: [
          ev([104.75, 32.4], 'info', '마천령, 담요를 감고 구르다', 'wei'),
          ev([104.55, 31.85], 'surrender', '강유성 마막 항복', 'wei'),
        ],
        people: ['deng-ai', 'deng-zhong'],
      },
      {
        date: '263년 11월',
        title: '면죽과 성도의 항복',
        chapter: '연의 117~118회',
        summary:
          '제갈량의 아들 제갈첨과 손자 제갈상이 면죽에서 등애를 막다 함께 전사했다. 초주의 권유로 유선은 성문을 열고 항복했고, 이에 반대한 북지왕 유심은 소열묘에서 처자를 죽이고 자결했다. 검각의 강유도 황제의 명을 받고 종회에게 항복했다.',
        moves: [
          mv('wei', [[104.55, 31.85], 'mianzhu'], 'advance', '등애', {
            size: 2,
            commanders: ['deng-ai'],
          }),
          mv('shu', ['chengdu', 'mianzhu'], 'advance', '제갈첨·제갈상', {
            commanders: ['zhuge-zhan', 'zhuge-shang'],
          }),
          mv('wei', ['mianzhu', 'chengdu'], 'advance', '성도로', { order: 1, size: 2 }),
        ],
        events: [
          ev('mianzhu', 'death', '제갈첨·제갈상 전사', 'wei'),
          ev('chengdu', 'surrender', '유선 항복', 'wei', 1),
          ev('jiange', 'surrender', '강유, 종회에게 항복', 'wei', 2),
        ],
        territory: { yi: 'wei' },
        people: [
          'zhuge-zhan',
          'zhuge-shang',
          'liu-shan',
          'qiao-zhou',
          'liu-chen',
          'jiang-wei',
          'deng-ai',
        ],
      },
      {
        date: '264년 1월',
        title: '종회의 난',
        chapter: '연의 119회',
        summary:
          '종회는 등애를 모반으로 몰아 압송하게 하고 성도에 들어갔다. 강유는 종회를 부추겨 함께 반란을 일으키게 하고 틈을 보아 촉을 되살리려 했다. 그러나 위의 장병들이 들고일어나 종회와 강유를 죽였고, 위관이 보낸 군사는 압송되던 등애 부자까지 죽였다.',
        moves: [
          mv('wei', ['jiange', 'fucheng', 'chengdu'], 'advance', '종회 입성', {
            size: 3,
            commanders: ['zhong-hui', 'jiang-wei'],
          }),
          mv('wei', ['chengdu', 'mianzhu', [104.35, 31.5]], 'retreat', '등애 압송', {
            commanders: ['deng-ai'],
          }),
        ],
        events: [
          ev('chengdu', 'death', '종회·강유 피살', 'wei', 1),
          ev([104.35, 31.5], 'death', '등애 부자 피살', 'wei', 1),
        ],
        people: ['zhong-hui', 'jiang-wei', 'deng-ai', 'wei-guan'],
        notes: [
          note(
            '강유의 마지막 계책',
            '강유는 종회를 이용해 위의 장수들을 없애고 유선을 다시 세우려 한다.',
            '배송지 주석이 인용한 『화양국지』와 『한진춘추』에 강유가 유선에게 "사직을 다시 편안히 하겠다"는 밀서를 보냈다는 기록이 있다.',
          ),
        ],
      },
    ],
  },
  {
    id: 'wu-fall',
    ko: '오의 멸망',
    hanja: '晉滅吳之戰',
    period: '279 ~ 280년',
    year: 279,
    chapters: '연의 120회',
    place: 'jianye',
    summary:
      '위를 이은 진의 사마염이 20여만 대군을 여섯 길로 나눠 오를 쳤다. 익주에서 내려온 왕준의 누선이 장강을 막은 쇠사슬을 녹이며 내려갔고, 넉 달 만에 손호가 항복해 삼국시대가 끝났다.',
    sides: [
      { faction: 'jin', label: '진군' },
      { faction: 'wu', label: '오군' },
    ],
    steps: [
      {
        date: '279년 11월',
        title: '진의 여섯 갈래 군',
        chapter: '연의 120회',
        summary:
          '양호가 죽기 전에 천거한 두예의 계획에 따라, 진은 사마주·왕혼·왕융·호분·두예·왕준의 여섯 갈래 군을 일으켰다. 익주에서는 왕준이 여러 해 동안 만든 거대한 누선 함대가 장강을 따라 내려갔다.',
        moves: [
          mv('jin', ['chengdu', 'jiangzhou', 'baidi'], 'advance', '왕준 누선', {
            size: 3,
            commanders: ['wang-jun'],
          }),
          mv('jin', ['xiangyang', [112.2, 30.8]], 'advance', '두예', {
            size: 2,
            commanders: ['du-yu'],
          }),
          mv('jin', ['xuchang', [114.0, 31.2]], 'advance', '호분', {}),
          mv('jin', ['runan', [114.7, 30.8]], 'advance', '왕융', {}),
          mv('jin', ['shouchun', 'hefei', [118.1, 31.75]], 'advance', '왕혼', {
            size: 2,
            commanders: ['wang-hun'],
          }),
          mv('jin', ['xiapi', [118.8, 32.5]], 'advance', '사마주', {}),
        ],
        events: [],
        territory: T_265,
        people: ['sima-yan', 'du-yu', 'wang-jun', 'wang-hun', 'zhang-hua', 'yang-hu'],
      },
      {
        date: '280년 1 ~ 3월',
        title: '파죽지세',
        chapter: '연의 120회',
        summary:
          '오는 장강의 좁은 협곡에 쇠사슬을 걸고 물속에 쇠말뚝을 박아 두었지만, 왕준은 뗏목으로 말뚝을 뽑고 기름을 부은 횃불로 쇠사슬을 녹였다. 강릉이 무너지자 두예는 "대나무를 쪼개듯 몇 마디만 지나면 칼날만 대도 갈라진다"며 진격을 재촉했다. 오의 승상 장제는 강을 건너 왕혼과 싸우다 전사했다.',
        moves: [
          mv(
            'jin',
            ['baidi', 'yiling', 'jiangling', 'xiakou', 'wuchang'],
            'advance',
            '왕준 수군 동진',
            { size: 3, commanders: ['wang-jun'] },
          ),
          mv('jin', [[112.2, 30.8], 'jiangling'], 'advance', '두예, 강릉으로', {
            size: 2,
            commanders: ['du-yu'],
          }),
          mv('wu', ['jianye', [118.3, 31.8]], 'advance', '장제, 강을 건너다', {
            order: 1,
            commanders: ['zhang-ti'],
          }),
        ],
        events: [
          ev('yiling', 'info', '쇠사슬을 녹이다', 'jin'),
          ev('jiangling', 'fall', '강릉 함락, 파죽지세', 'jin'),
          ev([118.3, 31.8], 'death', '장제 전사', 'jin', 1),
        ],
        territory: { jing: 'jin', jiao: 'jin' },
        people: ['wang-jun', 'du-yu', 'wang-hun', 'zhang-ti'],
      },
      {
        date: '280년 3월',
        title: '석두성의 항복',
        chapter: '연의 120회',
        summary:
          '왕준의 함대가 건업에 이르자 손호는 손을 뒤로 묶고 관을 수레에 싣고 나와 항복했다. 낙양에 끌려간 손호에게 사마염이 "이 자리를 마련해 두고 그대를 기다린 지 오래"라고 하자, 손호는 "신도 남쪽에 폐하의 자리를 마련해 두었습니다"라고 받아쳤다. 이로써 황건적의 난 이후 백 년 가까운 난세가 끝났다.',
        moves: [
          mv('jin', ['wuchang', [116.4, 30.1], 'jianye'], 'advance', '왕준 건업 입성', {
            size: 3,
            commanders: ['wang-jun'],
          }),
        ],
        events: [ev('jianye', 'surrender', '손호 항복, 삼국 통일', 'jin', 1)],
        territory: { yang: 'jin' },
        people: ['sun-hao', 'wang-jun', 'sima-yan'],
        notes: [
          note(
            '손호의 응수',
            '항복한 손호가 사마염 앞에서도 굽히지 않고 재치 있게 맞받아친다.',
            '『세설신어』와 『진서』에 같은 대화가 실려 있다. 연의는 "천하대세는 나뉘면 반드시 합쳐지고 합쳐지면 반드시 나뉜다"는 첫 구절로 이야기를 맺는다.',
          ),
        ],
      },
    ],
  },
]
