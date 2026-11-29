// 문장 안의 [채워야 할 칸]을 점선으로 표시합니다.
export default function Text({ children }) {
  if (typeof children !== 'string') return children ?? null;
  const parts = children.split(/(\[[^\]]+\])/g);
  return parts.map((part, i) =>
    /^\[[^\]]+\]$/.test(part) ? (
      <span key={i} className="todo">{part}</span>
    ) : (
      part
    ),
  );
}
