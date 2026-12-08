import { Bone } from './Bone';

// A photo beside a block of copy, the shape of the home, about and sustainability rows.
export function RowBones({ marginTop = '28px' }) {
  return (
    <div className="flex flex-wrap gap-5 [&>*]:flex-1" style={{ marginTop }}>
      <Bone height="320px" minWidth="280px" />
      <div className="grid min-w-[280px] flex-1 content-center gap-[14px]">
        <Bone width="120px" height="14px" />
        <Bone width="70%" height="34px" />
        <Bone width="100%" height="16px" />
        <Bone width="100%" height="16px" />
        <Bone width="85%" height="16px" />
      </div>
    </div>
  );
}
