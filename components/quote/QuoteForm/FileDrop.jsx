'use client';

import { useState } from 'react';
import { UploadIcon } from '@/components/ui/icons/UploadIcon';
import { cn } from '@/utils/cn';
import { formClasses as c } from './classes';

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
    <div className={`${c.field} ${c.full}`}>
      <label className={c.label}>
        Tech pack or references <small>· optional</small>
      </label>
      <label
        className={cn(c.drop, over && c.dropOver)}
        onDragEnter={hover}
        onDragOver={hover}
        onDragLeave={leave}
        onDrop={drop}
      >
        <UploadIcon className={c.dropIcon} aria-hidden="true" />
        <span>
          <b className={c.dropTitle}>Drop files or browse</b>
          <small className={c.dropNote}>
            PDF, images or spreadsheets · we&apos;ll ask for them by email when we reply
          </small>
        </span>
        <input className={c.dropInput} type="file" multiple onChange={(e) => onFiles(e.target.files)} />
      </label>
      <div className={c.files}>
        {names.map((name, i) => (
          <span className={c.file} key={`${name}-${i}`}>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
