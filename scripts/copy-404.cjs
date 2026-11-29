// GitHub Pages는 모르는 주소를 404.html로 보냅니다.
// index.html을 404.html로 복사해 두면 /projects/... 주소로 바로 들어와도 페이지가 열립니다.
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'));
