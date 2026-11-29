// 이미지가 있으면 보여 주고, 없으면 회색 자리 표시를 보여 줍니다.
// src는 '/images/...'(public 폴더 기준) 또는 https:// 주소를 쓸 수 있습니다.
export function assetUrl(src) {
  if (!src) return '';
  if (/^https?:\/\//.test(src)) return src;
  return import.meta.env.BASE_URL + src.replace(/^\//, '');
}

// fit="contain"이면 이미지를 자르지 않고 높이(또는 너비)에 맞춰 줄이고, 남는 자리는 검게 둡니다.
export default function ImageBox({ src, label, alt, className = '', fit }) {
  if (fit === 'contain') className += ' image-box--contain';
  if (!src) {
    return (
      <div className={`image-box image-box--empty ${className}`}>
        <span>[{label || '이미지'}]</span>
      </div>
    );
  }
  const url = assetUrl(src);
  if (/\.(mp4|webm)$/i.test(src)) {
    return (
      <div className={`image-box ${className}`}>
        <video src={url} autoPlay muted loop playsInline aria-label={alt || label} />
      </div>
    );
  }
  return (
    <div className={`image-box ${className}`}>
      <img src={url} alt={alt || label || ''} loading="lazy" />
    </div>
  );
}
