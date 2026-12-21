"use client";

type Props = {
  items: string[]; active: number; onSelect: (i: number) => void;
  onPrev: () => void; onNext: () => void; prevOff: boolean; nextOff: boolean; counter?: string;
};

/** Navigasi bawah: tombol besar (≥48px) di jangkauan ibu jari + indikator bagian aktif yang bisa disentuh. */
export function StepNav({ items, active, onSelect, onPrev, onNext, prevOff, nextOff, counter }: Props) {
  return (
    <nav className="hud-bot" aria-label="Navigasi">
      <button type="button" className="nav" onClick={onPrev} disabled={prevOff} aria-label="Sebelumnya"><span aria-hidden="true" className="chev">‹</span><span className="lbl">Back</span></button>
      <div className="mid">
        <ol className="dots">
          {items.map((t, i) => (
            <li key={t + i}>
              <button type="button" className={i === active ? "dot on" : "dot"} onClick={() => onSelect(i)} aria-label={t} aria-current={i === active ? "step" : undefined}><i /></button>
            </li>
          ))}
        </ol>
        {counter && <span className="hud-n" aria-live="polite">{counter}</span>}
      </div>
      <button type="button" className="nav" onClick={onNext} disabled={nextOff} aria-label="Berikutnya"><span className="lbl">Continue</span><span aria-hidden="true" className="chev">›</span></button>
    </nav>
  );
}
