import { Link } from 'react-router-dom';
import { profile } from '../data/profile.js';

const nav = [
  { id: 'about', label: '소개' },
  { id: 'projects', label: '프로젝트' },
  { id: 'unidev', label: 'UNIDEV' },
  { id: 'contact', label: '연락처' },
];

export default function Header() {
  return (
    <header className="site-header">
      <nav className="container site-nav" aria-label="주요 메뉴">
        <Link to="/" className="brand">
          {profile.name}
          <span className="brand-sub"> / {profile.nickname}</span>
        </Link>
        <div className="nav-links">
          {nav.map((item) => (
            <Link key={item.id} to={{ pathname: '/', hash: `#${item.id}` }}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
