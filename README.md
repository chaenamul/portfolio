# 김영진 포트폴리오

React(Vite)로 만든 포트폴리오 사이트입니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173 에서 미리보기
npm run build    # dist/ 폴더에 배포용 파일 생성
```

## 내용 고치기

화면에 나오는 글은 거의 다 두 파일에 있습니다. 대괄호 `[ ]`로 된 부분이 아직 채워야 할 칸이고, 화면에서는 점선 밑줄로 보입니다.

- `src/data/profile.js` — 이름, 사진, 이름 아래 한 줄(분야), 기본 정보, 이력, 기술 스택, UNIDEV, 연락처
- `src/data/projects.js` — 프로젝트 카드와 상세 페이지

## 이미지 넣기

`public/images/` 아래에 파일을 넣고, 데이터 파일에 `/images/파일이름` 으로 적습니다.

```js
photo: '/images/profile.jpg',
thumbnail: '/images/syrup/thumb.webp',
```

`https://` 로 시작하는 주소(예: 이미지 호스팅 레포의 jsDelivr 주소)도 그대로 쓸 수 있습니다. `.mp4` / `.webm` 은 자동 재생 영상으로 보입니다.

## 프로젝트 추가

`src/data/projects.js` 의 `projects` 배열에 항목을 하나 더 넣으면 홈 카드와 상세 페이지(`/projects/<slug>`)가 함께 생깁니다. 쓸 수 있는 칸은 파일 맨 위 주석에 정리되어 있습니다.

## 배포 (GitHub Pages)

이 폴더는 https://github.com/chaenamul/portfolio 와 연결되어 있고, 사이트 주소는 https://chaenamul.github.io/portfolio/ 입니다.

- `main` 브랜치에 push 할 때마다 `.github/workflows/deploy.yml` 이 자동으로 빌드·배포합니다.
- 레포 Settings → Pages → Source 는 **GitHub Actions** 로 되어 있어야 합니다.

레포 이름이 `<아이디>.github.io` 이면 `https://<아이디>.github.io/` 에, 다른 이름이면 `https://<아이디>.github.io/<레포이름>/` 에 올라갑니다. 경로는 워크플로가 알아서 맞춥니다.
