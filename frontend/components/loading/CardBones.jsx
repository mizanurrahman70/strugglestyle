import { Bone } from './Bone';

// A row of equal card blocks that wraps on narrow screens.
export function CardBones({ count = 4, height = '260px', marginTop = '40px' }) {
  return (
    <div className="flex gap-5 lt-900:flex-wrap [&>*]:flex-1" style={{ marginTop }}>
      {Array.from({ length: count }, (_, i) => (
        <Bone key={i} height={height} minWidth="200px" />
      ))}
    </div>
  );
}
