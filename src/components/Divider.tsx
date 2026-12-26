'use client';

interface DividerProps {
  visible?: boolean;
  notchWidth?: number;
}

export function Divider({ visible = true, notchWidth = 64 }: DividerProps) {
  return (
    <div className="notched-divider" data-visible={visible ? 'true' : 'false'} aria-hidden="true">
      <div className="notched-divider-line" />
      <div className="notched-divider-notch" style={{ width: `${notchWidth}px` }} />
    </div>
  );
}
