import { useEffect, useRef, useState } from 'react';
import { assetUrl } from './ImageBox.jsx';

// 게임 상점 페이지처럼 큰 화면 하나 + 아래 썸네일 줄로 보여 주는 갤러리입니다.
// items: [{ video: '영상 주소' } 또는 { src: '/images/...' }, label]
// 영상은 구글 드라이브 공유 링크, 유튜브 링크, .mp4 / .webm 파일을 쓸 수 있습니다.

function driveId(url) {
  return url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]+)/)?.[1];
}

function youtubeId(url) {
  return url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/)?.[1];
}

function videoSource(url) {
  const drive = driveId(url);
  if (drive) {
    return {
      kind: 'iframe',
      src: `https://drive.google.com/file/d/${drive}/preview`,
      thumb: `https://drive.google.com/thumbnail?id=${drive}&sz=w480`,
    };
  }
  const youtube = youtubeId(url);
  if (youtube) {
    return {
      kind: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${youtube}`,
      thumb: `https://i.ytimg.com/vi/${youtube}/hqdefault.jpg`,
    };
  }
  return { kind: 'file', src: assetUrl(url) };
}

function PlayIcon() {
  return (
    <span className="media__play" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="14" height="14">
        <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
      </svg>
    </span>
  );
}

function Stage({ item, title }) {
  const alt = item.label ? `${title} ${item.label}` : title;
  if (item.video) {
    const v = videoSource(item.video);
    if (v.kind === 'iframe') {
      return <iframe src={v.src} title={alt} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />;
    }
    return <video src={v.src} poster={item.poster ? assetUrl(item.poster) : undefined} controls playsInline aria-label={alt} />;
  }
  return <img src={assetUrl(item.src)} alt={alt} />;
}

function Thumb({ item }) {
  const [broken, setBroken] = useState(false);
  const src = item.poster ? assetUrl(item.poster) : item.video ? videoSource(item.video).thumb : assetUrl(item.src);
  return (
    <>
      {src && !broken && <img src={src} alt="" loading="lazy" onError={() => setBroken(true)} />}
      {item.video && <PlayIcon />}
    </>
  );
}

export default function MediaGallery({ items, title }) {
  const [index, setIndex] = useState(0);
  const stripRef = useRef(null);
  const count = items.length;
  const go = (step) => setIndex((i) => (i + step + count) % count);

  // 고른 썸네일이 썸네일 줄 가운데 오도록 옆으로만 스크롤
  useEffect(() => {
    const strip = stripRef.current;
    const el = strip?.children[index];
    if (!el) return;
    strip.scrollTo({ left: el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' });
  }, [index]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    }
  };

  const current = items[index];

  return (
    <section className="media" aria-label="갤러리" onKeyDown={onKeyDown}>
      <div className="media__stage">
        <Stage key={index} item={current} title={title} />
        {count > 1 && (
          <>
            <button type="button" className="media__nav media__nav--prev" onClick={() => go(-1)} aria-label="이전">
              ‹
            </button>
            <button type="button" className="media__nav media__nav--next" onClick={() => go(1)} aria-label="다음">
              ›
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="media__strip" ref={stripRef}>
          {items.map((item, i) => (
            <li key={i}>
              <button
                type="button"
                className="media__thumb"
                aria-current={i === index}
                aria-label={`${item.label || (item.video ? '영상' : '스크린샷')} 보기 (${i + 1}/${count})`}
                onClick={() => setIndex(i)}
              >
                <Thumb item={item} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
