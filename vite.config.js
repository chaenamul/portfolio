import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH: 사이트가 올라갈 경로.
// - https://<아이디>.github.io/ 에 올리면 '/'
// - https://<아이디>.github.io/<레포이름>/ 에 올리면 '/<레포이름>/'
// GitHub Actions 배포(.github/workflows/deploy.yml)에서는 자동으로 맞춰집니다.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
});
