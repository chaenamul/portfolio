// 홈 화면의 소개 · 이력 · UNIDEV · 연락처 내용입니다.
// 대괄호 [ ]로 된 부분이 아직 채워야 할 칸입니다. (화면에서도 점선으로 표시됩니다)
// 이미지는 public/images/ 아래에 넣고 '/images/파일이름' 처럼 적으면 됩니다.

export const profile = {
  name: '김영진',
  nickname: '나물',
  tagline: '[한 줄 소개 — 예: 게임 기획자]',
  photo: '', // 예: '/images/profile.jpg'

  info: [
    { label: '학교 · 전공', value: '고려대학교 컴퓨터학과' },
    { label: '이메일', value: 'vorldhkd@gmail.com' },
  ],

  intro: [
    '[자기소개 3~4문장 — 어떤 개발자인지, 무엇을 만들어 왔는지, 지금 관심 있는 것.]',
  ],

  // 최신순으로 적어 주세요.
  history: [
    { date: '2025', text: '홍익대학교 디자인컨버전스학부 제5회 졸업전시 <OVER°> 출품 — The Unwound Kingdom' },
    { date: '2025.02', text: '2025 NDM 완성도 부문 우수상 — PARRY THAT' },
    { date: '2025.01', text: 'UNIJAM 3회 최우수상 — 라프의 장난감 상자' },
    { date: '2024.01', text: 'UNIJAM 2회 참가' },
    { date: '2023.07', text: '넥슨 재밌넥 게임잼 대상 — 시럽은 시럽!' },
    { date: '2023.01', text: 'UNIJAM 1회 참가' },
  ],

  skills: ['[게임 엔진]', '[언어]', '[툴 · 서비스]'],

  unidev: {
    name: 'UNIDEV',
    fullName: '전국대학생게임개발동아리연합',
    items: [
      { date: '[YYYY] — 현재', text: '회장' },
      { date: '2026.08', text: '제4회 UNICON 주최' },
      { date: '[YYYY.MM]', text: 'SEGA 채용설명회 (KOREC 공동)' },
    ],
  },

  contacts: [
    { label: '[이메일]', href: 'mailto:you@example.com' },
    { label: '[GitHub]', href: '' },
  ],
};
