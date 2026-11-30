// 프로젝트 목록입니다. 배열 순서대로 홈 화면에 보입니다. (대표작을 위로)
//
// 한 프로젝트에 쓸 수 있는 칸:
//   slug       주소에 쓰일 영문 이름 (/projects/<slug>)
//   title      프로젝트 이름
//   category   분야 (예: 게임잼, 졸업작품)
//   year       연도 — 게임잼처럼 짧은 프로젝트
//   start, end 시작 · 종료 연월 (예: '2025.04', '2025.12') — 게임잼이 아닌 긴 프로젝트는 year 대신 이 둘을 적기
//   badge      카드에 강조할 성과 (예: 대상) — 없으면 비워 두기
//   summary    카드에 보일 한두 문장
//   tags       카드 아래 태그
//   thumbnail  카드 이미지 (예: '/images/syrup/thumb.png')
//   thumbnailFit  'contain'이면 카드 이미지를 자르지 않고 높이에 맞춰 줄임 (남는 좌우는 검은 여백)
//   oneLiner   상세 페이지 제목 아래 한 문장
//   build      게임 빌드 주소 — 있으면 상세 페이지 상단(한 문장 아래)에 작은 '게임 빌드 링크' 버튼으로 보임
//   meta       상세 페이지 상단 정보 [{ label, value, href? }]
//   hero       상세 페이지 큰 이미지 { src, label } — media가 있으면 대신 media를 보여 줌
//   media      상세 페이지 상단 갤러리 (상점 페이지처럼 큰 화면 + 썸네일 줄). 적은 순서대로 보임.
//              영상: { video: '구글 드라이브 · 유튜브 링크 또는 .mp4', label }
//              이미지: { src: '/images/...', label }
//   sections   본문. 각 섹션은 title과 아래 중 필요한 것만:
//              paragraphs: [문단], list: [항목], steps: [흐름],
//              links: [{ label, href, desc }], cards: [{ title, body }],
//              note: '섹션 끝에 작게 붙는 안내 문구', gallery: [{ src, label }],
//              figure: { title, paragraphs, images: [{ src, caption, wide? }] }
//                — 본문 안에 설명과 함께 넣는 이미지. 자르지 않고 원래 비율로, 누르면 원본이 열림.
//                  wide: true면 한 줄을 다 씀

export const projects = [
  {
    slug: 'syrup',
    title: '시럽은 시럽!',
    category: '게임잼',
    year: '2023',
    badge: '대상',
    summary: '넥슨 재밌넥 2박 3일 게임잼에서 만든 팬케이크 vs 셰프 2인 대전 게임. 기획으로 참여해 대상을 받았습니다.',
    tags: ['기획', 'Unity', '5인 팀'],
    thumbnail: '/images/syrup/01-key-art.webp',
    oneLiner: '팬케이크를 요리하려는 셰프와, 그 공격을 피해 버텨야 하는 팬케이크. 한 키보드로 둘이 겨루는 캐주얼 2인 대전 게임입니다.',
    build: 'https://drive.google.com/file/d/1QB43acR18y5LT_HVH5lav49hffy2XgA5/view?usp=sharing',
    meta: [
      { label: '행사', value: '2023 넥슨 재밌넥 (2박 3일 게임잼)' },
      { label: '결과', value: '대상' },
      { label: '역할', value: '기획' },
      { label: '팀', value: '5명 — 기획 1 · 프로그래밍 2 · 아트 2' },
      { label: '개발 환경', value: 'Unity 2022.3 · PC · 2D' },
    ],
    media: [
      { video: 'https://drive.google.com/file/d/11chU8lYfBq2tfRKatY1JepqkKZcESqW2/view?usp=sharing', label: '플레이 영상' },
      { src: '/images/syrup/01-key-art.webp', label: '일러스트' },
      { src: '/images/syrup/02-how-to-play.png', label: '조작법 · 스토리 화면' },
      { src: '/images/syrup/03-play.webp', label: '플레이 화면' },
      { src: '/images/syrup/04-play.webp', label: '플레이 화면' },
      { src: '/images/syrup/05-play.webp', label: '플레이 화면' },
      { src: '/images/syrup/06-result.webp', label: '결과 화면' },
    ],
    sections: [
      {
        title: '개요',
        paragraphs: [
          '1P는 팬케이크가 되어 WASD로 움직이며 공격을 피하고, 2P는 셰프가 되어 방향키로 조준점을 옮겨 세 가지 공격을 번갈아 씁니다. 팬케이크가 60초를 버티면 팬케이크의 승리, 체력 3칸을 모두 잃으면 셰프의 승리입니다.',
        ],
        // steps: ['시작 화면', '3초 준비', '대결', '생존 시간 표시', '시작 화면으로'],
      },
      {
        title: '내가 한 일',
        list: [
          '게임 컨셉과 플로우 기획',
          '1P · 2P 조작 체계 설계',
          '셰프 공격 3종의 범위와 타이밍 설계',
          '팬케이크 체력 · 단풍잎 대시 시스템 설계',
          '구현 체크리스트 작성',
        ],
      },
      {
        title: '셰프 공격',
        list: [
          '포크 찍기 — 시전 시 선딜레이 후 세로로 내려찍는다.',
          '시럽 빔 — 시전 시 선딜레이 후 가로 범위를 공격한다.',
          '시럽 붓기 — 커서를 천천히 따라온다. 시전 시 현재 손 위치에서 즉시 시럽을 붓기 시작하며 바닥에 닿은 시럽은 일정시간 자리에 남아 팬케이크를 둔화시킨다.',
        ],
      },
      {
        title: '단풍잎 대시',
        paragraphs: ['단풍잎이 간헐적으로 맵 위쪽에서 하늘하늘 떨어집니다. 팬케이크가 단풍잎을 얻으면 대시를 한 번 쓸 수 있습니다.'],
      },
      {
        title: '기획 문서',
        paragraphs: ['게임잼 기간에 실제로 작성한 기획 문서입니다. 시스템 기획, 조작법, 셰프 공격 기술별 범위와 타이밍이 정리되어 있습니다.'],
        links: [
          { label: '기획서', href: 'https://app.notion.com/p/687ec1cd0f2144dcae47a490555239ae', desc: '개요 · 게임 플로우 · 조작법 · 공격 기술 · 팬케이크 시스템' },
          { label: '구현 체크리스트', href: 'https://app.notion.com/p/91b42b278f5345d8bc3ecf7a129d5ef8', desc: '구현 항목별 점검표' },
        ],
      },
    ],
  },

  {
    slug: 'toy-box',
    title: '라프의 장난감 상자',
    category: '게임잼',
    year: '2025',
    badge: '최우수상',
    summary: '고대 신 라프의 장난을 피해 살아남는 타일 기반 보스 회피 게임. UNIJAM 3회에서 보스 패턴과 기믹 기획을 맡아 최우수상을 받았습니다.',
    tags: ['콘텐츠 기획'],
    thumbnail: '/images/toy-box/01-title.webp',
    oneLiner: '고대 신 라프가 타일맵 위에 벌이는 장난을 한 칸씩 움직이며 피해, 세 페이즈를 버티는 보스 회피 게임입니다.',
    build: 'https://drive.google.com/file/d/1GiknwA0gRU5QsjOeHTwSM8JHTcF65fSg/view?usp=sharing',
    meta: [
      { label: '행사', value: 'UNIJAM 3회 (게임잼)' },
      { label: '결과', value: '최우수상' },
      { label: '역할', value: '콘텐츠 기획 (보스 패턴, 기믹)' },
      { label: '팀', value: '5명 — 기획 2 · 프로그래밍 2 · 아트 1' },
      { label: '개발 환경', value: 'Unity · PC' },
    ],
    media: [
      { video: 'https://drive.google.com/file/d/1gcm4CR7vH2uPdZTXS1o468y6q9dPmtkS/view?usp=sharing', label: '플레이 영상' },
      { src: '/images/toy-box/01-title.webp', label: '타이틀 화면' },
      { src: '/images/toy-box/02-controls.webp', label: '조작 설명 화면' },
      { src: '/images/toy-box/03-dialogue.webp', label: '라프 대사 화면' },
      { src: '/images/toy-box/04-phase2.webp', label: '플레이 화면 (페이즈 2)' },
      { src: '/images/toy-box/05-phase3.webp', label: '플레이 화면 (페이즈 3)' },
    ],
    sections: [
      {
        title: '개요',
        paragraphs: [
          '가로 10칸 × 세로 5칸 타일맵 위에서 방향키로 한 칸씩 움직이며 라프의 공격을 피합니다. 라프의 공격은 타일을 낭떠러지 · 가시 · 블럭 등으로 바꾸고, 바뀐 타일이 다음 움직임을 막습니다.',
          '페이즈는 세 개입니다. 한 페이즈를 버틸 때마다 새 이동 능력인 "권능"과 방해 요소인 "패널티"가 함께 붙고, 세 페이즈를 모두 버티면 라프의 봉인을 막아 내게 됩니다.',
        ],
      },
      {
        title: '내가 한 일',
        list: [
          '보스 공격 5종 설계',
          '보스 공격을 조합한 패턴 설계, 패턴별 선딜레이 · 지속시간 · 간격 수치 결정',
          '페이즈별 권능 · 패널티 · 진행 시간 구성',
          '프로그래머가 만든 Unity 패턴 에디터로 패턴을 직접 제작',
        ],
        figure: {
          title: '패턴 에디터로 만든 가시 파도',
          paragraphs: [
            '보스 패턴은 프로그래머가 만들어 준 Unity 에디터 기능으로 직접 만들었습니다. 패턴 하나는 여러 개의 타일셋으로 이루어지고, 타일셋마다 타일 종류와 Startup · Holding · Cooldown 시간을 정한 뒤 10×5 격자에서 해당 칸을 체크합니다.',
            '아래는 플레이 영상 0:50부터 나오는 가시 파도 패턴의 에디터 화면입니다.',
          ],
          images: [
            { src: '/images/toy-box/editor-01-tileset.png', caption: '타일셋 - 타일 종류, 선딜레이/유지시간, 바꿀 칸 선택 가능' },
            { src: '/images/toy-box/editor-02-tiletype.png', caption: '타일 종류 선택 (VOID · BASE · SPIKE · FALL · TADDYBEAR)' },
            { src: '/images/toy-box/editor-03-wave.png', caption: '타일셋 5-10 | 같은 패턴의 가시를 시간순으로 한 줄 씩 왼쪽으로 옮겨 가며 파도처럼 보이게 제작', wide: true },
          ],
        },
      },
      {
        title: '보스 공격',
        paragraphs: [
          '라프의 공격은 다섯 종류입니다. 플레이어는 한 칸씩, 대시로는 두 칸씩 움직이므로 공격마다 걷기와 대시에 어떻게 반응할지도 함께 정했습니다.',
        ],
        list: [
          '기차 소환 — 장난감 기차가 한 행이나 열을 가로지름',
          '가시발판 생성 — 밟으면 피해. 대시로 지나가도 피해',
          '1×1 블럭 벽 낙하 — 한 칸을 막는 벽. 지나갈 수 없고, 대시는 벽 바로 앞에서 멈춤',
          '3×3 토끼 인형 낙하 — 기준 칸을 중심으로 3×3 범위에 떨어짐',
          '타일 파괴 / 생성 — 타일을 부숴 낭떠러지로 만들거나 다시 채움. 낭떠러지는 대시로만 건널 수 있고, 대시로 내려서면 0.4초 동안은 떨어지지 않음',
        ],
      },
    ],
  },
  
  {
    slug: 'unwound-kingdom',
    title: 'The Unwound Kingdom',
    category: '졸업작품',
    start: '2025.04',
    end: '2025.12',
    // badge: ,
    summary: '스팀펑크 세계관의 덱빌딩 카드 배틀에 소속 · 직군 시너지를 더한 게임. 2025 홍익대학교 디자인컨버전스학부 졸업전시 <OVER°>에 출품했습니다.',
    tags: ['덱빌딩', '카드 배틀', '시너지'],
    thumbnail: '/images/unwound-kingdom/01-title.webp',
    oneLiner: '아군 유닛을 배치하고, 유닛마다 딸린 행동 카드로 싸우는 스팀펑크 덱빌딩 카드 게임. 같은 소속과 직군의 유닛을 모으면 시너지가 켜집니다.',
    build: 'https://drive.google.com/file/d/1I0SoGP2_LpX_Vv4NkvIl0gitJYh-OKWq/view',
    meta: [
      { label: '전시', value: '홍익대학교 디자인컨버전스학부 제5회 졸업전시 <OVER°>' },
      { label: '기간', value: '2025.04 ~ 2025.12' },
      { label: '작업명', value: '스팀펑크카드TFT' },
      { label: '역할', value: '기획' },
      { label: '팀', value: '3명 — 기획 1 · 프로그래밍 1 · 아트 1' },
      { label: '개발 환경', value: 'Unity' },
    ],
    media: [
      { src: '/images/unwound-kingdom/01-title.webp', label: '타이틀 화면' },
      { src: '/images/unwound-kingdom/02-card-select.webp', label: '카드 선택 화면' },
      { src: '/images/unwound-kingdom/03-unit-placement.webp', label: '유닛카드 배치 화면' },
      { src: '/images/unwound-kingdom/04-battle.webp', label: '전투 화면' },
    ],
    sections: [
      {
        title: '개요',
        paragraphs: [
          '왼쪽 필드에는 아군 유닛 카드를, 오른쪽 필드에는 적군을 놓고 싸웁니다. 매 턴 카드를 뽑아, 유닛에 딸린 행동 카드와 전술 카드를 씁니다. 적군을 모두 처치하면 승리, 아군이 모두 쓰러지면 패배입니다.',
          '전투 사이에는 상점에서 스킬 카드를 사거나 지우고, 주점에서 새 유닛을 영입하고, 무작위 이벤트로 유닛을 강화하며 덱을 키워 갑니다.',
        ],
        steps: ['전투 전 배치', '턴 시작: 카드 뽑기', '카드 사용', '턴 종료', '승패 판정'],
      },
      {
        title: '핵심 설계',
        cards: [
          {
            title: '코스트는 시간',
            body: '적의 행동에도 코스트가 정해져 있고, 플레이어는 매 턴 적 행동 3개만큼의 코스트를 쓸 수 있습니다. 코스트는 시간을 뜻해서, 카드를 써서 코스트를 소모하다가 적의 공격 시점에 도달하면 그때 적이 공격합니다.',
          },
          {
            title: '유닛에 묶인 행동 카드',
            body: '모든 아군 유닛은 자기 행동 카드를 하나씩 가지고, 효과는 그 유닛의 공격력을 따릅니다. 유닛이 쓰러지면 그 카드는 덱에 남아 있어도 이번 전투 동안 쓸 수 없습니다.',
          },
          {
            title: '소속 · 직군 시너지',
            body: '소속 5종(증기기관 · 귀족 · 비밀결사 · 연금술사 · 시계공)과 직군 8종(돌격병 · 파수꾼 · 전략가 · 에어로넛 · 총잡이 · 폭발 전문가 · 기계공 · 지원가)이 겹치며 시너지가 켜집니다. 예를 들어 비밀결사는 필드에 정확히 1명 또는 4명일 때만 효과가 발동합니다.',
          },
          {
            title: '코스트와 카드 수치',
            body: '효과마다 1코스트당 수치 기준을 세우고, 카드별 코스트와 효과 수치를 데이터 시트에 직접 채웠습니다.',
          },
        ],
      },
      {
        title: '내가 한 일',
        list: [
          '카드 분류와 전투 규칙 설계',
          '소속 · 직군 시너지 설계',
          '유닛 · 스킬 · 적 카드 목록 작성',
          '전투 외 이벤트(상점 · 주점 · 접선 · 파견 · 체력 단련) 설계',
          '코스트당 수치 기준 수립',
          '게임 데이터 시트 작성 — 문자열 · 몬스터 웨이브 · 카드 수치 등을 직접 입력',
          '구현 체크리스트 작성',
        ],
        figure: {
          title: '직접 채운 게임 데이터',
          paragraphs: ['게임에 들어가는 데이터 시트를 직접 채웠습니다. 아래는 그중 일부입니다.'],
          images: [
            { src: '/images/unwound-kingdom/data-01-gamestring.png', caption: 'GameString — 스킬 카드 이름과 설명 문구', wide: true },
            { src: '/images/unwound-kingdom/data-02-wave.png', caption: '몬스터 웨이브 — 웨이브별 적 유닛 배치(행 · 열 · 유닛)' },
            { src: '/images/unwound-kingdom/data-03-card-stat.png', caption: '카드 수치 — 카드별 코스트와 효과 수치' },
          ],
        },
      },
      {
        title: '기획 문서',
        links: [
          {
            label: '기획서',
            href: 'https://app.notion.com/p/TFT-1d7b7370a078807cb8ffeed108903e72',
            desc: '시스템 · 카드 · 시너지 · 용어 목록 · 구현 체크리스트',
          },
          {
            label: '데이터 시트',
            href: 'https://docs.google.com/spreadsheets/d/1YamuIh-5mh-hBm8bmlpQ88e5XFEh1QyqOYv82_ggjMM/edit?usp=sharing',
            desc: '유닛 · 스킬 · 전술 카드와 스탯 · 시너지 · 키워드 · 스테이지 · 웨이브 · 이벤트 · 게임 문자열',
          },
        ],
      },
    ],
  },

  {
    slug: 'parry-that',
    title: 'PARRY THAT',
    category: '리듬 게임',
    start: '2025.01',
    end: '2025.02',
    badge: 'NDM 우수상',
    summary: '악기 몬스터가 쏘는 음표를 박자에 맞춰 칼로 튕겨내는 패링 액션 리듬 게임. 초기 2개월 PM으로 참여해 2025 NDM 완성도 부문 우수상을 받았습니다.',
    tags: ['PM', 'Fun QA', '모바일'],
    thumbnail: '/images/parry-that/01-parry.webp',
    thumbnailFit: 'contain', // 세로 이미지라 자르지 않고 높이에 맞춤 (좌우는 검은 여백)
    oneLiner: '모바일 스와이프 액션을 리듬 게임에 접목한 패링 액션 리듬 게임. 악기 몬스터가 쏘는 음표를 박자에 맞춰 튕겨내 되돌려 줍니다.',
    meta: [
      { label: '행사', value: '2025 NDM' },
      { label: '결과', value: '완성도 부문 우수상' },
      { label: '기간', value: '2025.01 ~ 2025.02' },
      { label: '역할', value: 'PM (2025.01 – 02, 초기 2개월)' },
      { label: '팀', value: '[팀 구성]' },
      { label: '플랫폼', value: '모바일' },
    ],
    media: [
      { video: 'https://drive.google.com/file/d/1SPkrAaXGGwHq46phtImoR9sYDG2jDRJw/view?usp=sharing', label: '플레이 영상 (2025.02)' },
      { src: '/images/parry-that/01-parry.webp', label: '패링 장면' },
      { src: '/images/parry-that/02-play.webp', label: '플레이 화면' },
      { src: '/images/parry-that/03-play.webp', label: '플레이 화면' },
    ],
    sections: [
      {
        title: '개요',
        paragraphs: [
          '악기 몬스터가 박자에 맞춰 음표를 쏘면, 플레이어는 탭과 스와이프로 칼을 휘둘러 튕겨냅니다. 튕겨낸 음표는 몬스터에게 피해를 주고, 놓치면 플레이어가 피해를 입습니다. 흑백 화면에서 몬스터는 체력이 줄수록 색을 되찾고, 스테이지 사이에는 짧은 컷신과 대사로 이야기가 이어집니다.',
          '게임 아이디어는 다른 기획자가 가져왔고, 저는 프로젝트 초기 2개월 동안 PM으로 참여했습니다.',
        ],
        steps: ['시작 화면', '스테이지 선택', '스테이지', '결과 · 별점'],
      },
      {
        title: '플레이',
        links: [
          { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.HardButton.ParryThat', desc: '현재 출시 버전' },
        ],
        note: '갤러리의 플레이 영상에 담긴 모습 이후로는 제가 참여하지 않았다는 점 참고 부탁드립니다.',
      },
      {
        title: '내가 한 일',
        list: [
          '기능 단위 작업 분해와 프로그래머 역할 분배',
          '일정 변화에 맞춘 역할 재분배, 시연 · NDM 마감에서 거꾸로 짠 작업 목록 관리',
          '마감 직전 진행 점검과 버그 목록 정리',
          'Fun QA: 플레이 경험에서 생긴 문제를 정리하고 해결 방법 제시',
        ],
      },
      {
        title: 'Fun QA — 플레이 문제와 개선',
        cards: [
          {
            title: '입력 타이밍이 헷갈린다',
            body: '누른 뒤 칼을 휘두르는 애니메이션과, 손을 떼야 입력되는 스와이프 때문에 박자를 맞추기 어려웠습니다. 입력을 탭 · 스와이프 · 롱터치 단위로 쪼개 누르는 순간 약패링이 나가고 드래그에서 강패링이 발동하도록 바꿨고, 스와이프 인식 시간을 줄이고 베기 이펙트도 7장에서 3장으로 줄여 바로 베는 느낌을 살렸습니다.',
          },
          {
            title: '강 · 약 패링과 판정 기준이 구분되지 않는다',
            body: '탄 모양은 같게 두고 효과로 강약을 구분했습니다. 패링탄 가운데 흰 부분이 넓어 판정이 모호하던 문제는 모양을 균일하게 다듬어 해결하고, 판정선은 없앴습니다.',
          },
          {
            title: '"그냥 리듬게임 아니냐"',
            body: '패링이 콘셉트로만 쓰인다는 피드백에, 근거리 몹을 주력으로 써서 직접 쳐내는 느낌을 살리고 몹 체력을 줄여 쓰러지면 다음 몹이 이어 오는 방향을 제시했습니다.',
          },
          {
            title: '패링 손맛이 약하다',
            body: '패링 순간에 진동과 이펙트를 더하고, 스와이프 방향 판정 각도를 좌우 60도 · 상하 120도로 정리해 의도와 다르게 인식되는 일을 줄였습니다.',
          },
        ],
      },
    ],
  },

];

// 카드와 상세 페이지 상단에 보일 날짜. start · end가 있으면 기간, 없으면 연도.
export function projectDate(project) {
  if (project.start && project.end) return `${project.start} ~ ${project.end}`;
  return project.year ?? '';
}

export function findProject(slug) {
  return projects.find((p) => p.slug === slug);
}
