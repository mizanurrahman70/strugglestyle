// One shimmering placeholder bar. Size and top margin are set per bar, as in legacy.
export function Bone({ width, height, minWidth, marginTop }) {
  return (
    <i
      className="block [animation:sk_1.4s_linear_infinite] rounded-[12px] bg-[linear-gradient(100deg,#F3EEE4_30%,#FAF7F1_50%,#F3EEE4_70%)] [background-size:300%_100%]"
      style={{ width, height, minWidth, marginTop }}
    />
  );
}
