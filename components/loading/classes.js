// Route skeleton classes (legacy js/skeleton.js: the `#sk` overlay). It sits over the page below the
// header (z-40 under the header's z-50) and ignores the pointer.
export const skeletonClasses = {
  root: 'pointer-events-none fixed inset-0 z-40 overflow-hidden bg-white px-[max(16px,calc((100vw_-_1280px)/2_+_32px))] pt-24 lt-900:pt-[84px]',
  bone: 'block rounded-[12px] bg-[linear-gradient(100deg,#F3EEE4_30%,#FAF7F1_50%,#F3EEE4_70%)] [animation:sk_1.4s_linear_infinite] [background-size:300%_100%]',
  centered: 'flex flex-col items-center gap-[14px]',
  row: 'flex gap-5 [&>*]:flex-1',
};
