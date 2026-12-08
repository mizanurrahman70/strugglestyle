'use client';

import { useState } from 'react';
import { UploadIcon } from '@/components/ui/icons/UploadIcon';
import { cn } from '@/utils/cn';

// Tech-pack drop zone: a picker or drag-and-drop, highlighted while dragging, listing the chosen
// file names. Nothing is uploaded; the names go into the request as "(will send)".
export function FileDrop({ names, onFiles }) {
  const [over, setOver] = useState(false);
  const hover = (e) => {
    e.preventDefault();
    setOver(true);
  };
  const leave = (e) => {
    e.preventDefault();
    setOver(false);
  };
  const drop = (e) => {
    leave(e);
    onFiles(e.dataTransfer.files);
  };
  return (
    <div className={`${'group/f flex min-w-0 flex-col gap-[6px]'} ${'[grid-column:1/-1]'}`}>
      <label className="text-[12.5px] font-semibold text-text [&_small]:font-normal [&_small]:text-muted">
        Tech pack or references <small>· optional</small>
      </label>
      <label
        className={cn(
          'relative flex cursor-pointer items-center gap-[14px] rounded-[14px] border-[1.5px] border-dashed border-[#DDD2BE] bg-soft p-[18px] text-[12.5px] font-semibold text-text [transition:border-color_.2s,background_.2s] hover:border-green-600 hover:bg-[#F7F0E0]',
          over && 'border-green-600 bg-[#F7F0E0]',
        )}
        onDragEnter={hover}
        onDragOver={hover}
        onDragLeave={leave}
        onDrop={drop}
      >
        <UploadIcon
          className="size-[34px] flex-none rounded-[10px] bg-white p-[7px] text-green-700"
          aria-hidden="true"
        />
        <span>
          <b className="block text-[14px]">Drop files or browse</b>
          <small className="text-[12.5px] font-normal text-muted">
            PDF, images or spreadsheets · we&apos;ll ask for them by email when we reply
          </small>
        </span>
        <input className="absolute size-px opacity-0" type="file" multiple onChange={(e) => onFiles(e.target.files)} />
      </label>
      <div className="mt-2 flex flex-wrap gap-[6px]">
        {names.map((name, i) => (
          <span className="rounded-[999px] bg-green-100 px-[10px] py-1 text-[12px] text-green-800" key={`${name}-${i}`}>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
