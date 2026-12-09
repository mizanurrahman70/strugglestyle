import { Bone } from './Bone';

// A centred heading block: a title bar and lead lines.
export function HeadBones({ lines = 2 }) {
  return (
    <div className="mt-8 flex flex-col items-center gap-[14px]">
      <Bone width="min(520px,80%)" height="44px" />
      {Array.from({ length: lines }, (_, i) => (
        <Bone key={i} width={i ? 'min(560px,86%)' : 'min(680px,92%)'} height="16px" />
      ))}
    </div>
  );
}
