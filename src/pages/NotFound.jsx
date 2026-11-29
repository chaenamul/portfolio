import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container stack">
        <h1 className="h-section">페이지를 찾을 수 없어요</h1>
        <p className="body-text">
          <Link to="/">홈으로 돌아가기</Link>
        </p>
      </div>
    </section>
  );
}
