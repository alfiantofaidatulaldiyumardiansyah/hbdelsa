"use client";
import { useEffect, useState } from "react";
import { birthday } from "@/data/birthday-content";

const TARGET = new Date("2027-01-03T00:00:00+07:00").getTime();

function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const id = window.setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  if (now === null) return <div className="cd" aria-hidden="true" />;
  const d = TARGET - now;
  if (d <= 0) return <p className="cd-today">Hari ini sepenuhnya milikmu</p>;
  const u: [number, string][] = [[Math.floor(d / 864e5), "hari"], [Math.floor(d / 36e5) % 24, "jam"], [Math.floor(d / 6e4) % 60, "menit"], [Math.floor(d / 1e3) % 60, "detik"]];
  return (
    <div className="cd" role="timer" aria-label="Hitung mundur menuju Happy Birthday 18th">
      {u.map(([n, l]) => <div key={l}><b>{String(n).padStart(2, "0")}</b><span>{l}</span></div>)}
    </div>
  );
}

export function Landing({ onNext }: { onNext: () => void }) {
  return (
    <div className="fs center">
      <p className="fs-eyebrow">Happy Birthday 18th</p>
      <h1 className="ls-name">{birthday.firstName}</h1>
      <p className="ls-greet">Eighteen Looks Beautiful on You.</p>
      <Countdown />
      <p className="ls-date">{birthday.dateDisplay}</p>
      <button type="button" className="btn light big" onClick={onNext}>Discover the Little Surprise</button>
    </div>
  );
}
