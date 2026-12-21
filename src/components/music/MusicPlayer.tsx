"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { player } from "@/lib/player";
import { Cover } from "./Cover";
import { Visualizer } from "./Visualizer";
import { IClose, IList, IMute, INext, IPause, IPlay, IPrev, IRepeat, IShuffle, IVol } from "./Icons";

const fmt = (s: number) => { if (!isFinite(s) || s < 0) s = 0; const m = Math.floor(s / 60); return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`; };
const useP = () => useSyncExternalStore(player.subscribe, player.getState, player.serverState);

/** Pemutar melayang: pil compact (selalu ada, tidak menutupi navigasi) + panel lengkap (playlist & kontrol). */
export function MusicPlayer() {
  const s = useP();
  const [open, setOpen] = useState(false);
  const [pop, setPop] = useState(0);
  const prev = useRef(s.playing);
  const tr = player.tracks[s.index];
  useEffect(() => { if (prev.current !== s.playing) setPop((n) => n + 1); prev.current = s.playing; }, [s.playing]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <div className={`mp${s.playing ? " playing" : ""}`} role="group" aria-label="Pemutar musik">
        <button type="button" className="mp-cover" onClick={() => setOpen(true)} aria-label={`Buka pemutar. Sedang: ${tr.title}`}>
          <Cover track={tr} className={s.playing ? "spin" : ""} />
        </button>
        <button type="button" key={pop} className="mp-play pop" onClick={() => player.toggle()} aria-label={s.playing ? "Jeda musik" : "Putar musik"}>{s.playing ? <IPause /> : <IPlay />}</button>
        <span className="mp-eq" aria-hidden="true"><i /><i /><i /><i /></span>
        {(s.blocked || s.error) && <p className="mp-hint" role="status">{s.error ?? "Ketuk ▶ untuk menyalakan musik"}</p>}
      </div>
      {open && createPortal(
        <div className="mp-sheet-wrap" onClick={() => setOpen(false)}>
          <div className="mp-sheet" role="dialog" aria-modal="true" aria-label="Pemutar musik" onClick={(e) => e.stopPropagation()}>
            <div className="mp-head"><span className="mp-head-t">Now Playing</span><button type="button" className="mp-x" onClick={() => setOpen(false)} aria-label="Tutup pemutar" autoFocus><IClose /></button></div>
            <div className="mp-now">
              <Cover track={tr} className={`big${s.playing ? " spin" : ""}`} />
              <div className="mp-meta"><b>{tr.title}</b><span>{tr.artist}</span>{s.error && <em role="alert">{s.error}</em>}</div>
            </div>
            <Visualizer playing={s.playing} />
            <div className="mp-seek">
              <span>{fmt(s.time)}</span>
              <input type="range" min={0} max={s.duration || 1} step={0.1} value={Math.min(s.time, s.duration || 1)} onChange={(e) => player.seek(Number(e.target.value))} aria-label="Posisi lagu" aria-valuetext={`${fmt(s.time)} dari ${fmt(s.duration)}`} disabled={!s.duration} />
              <span>{fmt(s.duration)}</span>
            </div>
            <div className="mp-ctl">
              <button type="button" className={s.shuffle ? "on" : ""} onClick={() => player.toggleShuffle()} aria-pressed={s.shuffle} aria-label="Acak"><IShuffle /></button>
              <button type="button" onClick={() => player.prev()} aria-label="Lagu sebelumnya"><IPrev /></button>
              <button type="button" className="big" onClick={() => player.toggle()} aria-label={s.playing ? "Jeda" : "Putar"}>{s.playing ? <IPause /> : <IPlay />}</button>
              <button type="button" onClick={() => player.next()} aria-label="Lagu berikutnya"><INext /></button>
              <button type="button" className={s.repeat !== "off" ? "on" : ""} onClick={() => player.cycleRepeat()} aria-label={`Ulangi: ${s.repeat === "off" ? "mati" : s.repeat === "all" ? "semua" : "satu lagu"}`}><IRepeat one={s.repeat === "one"} /></button>
            </div>
            <div className="mp-vol">
              <button type="button" onClick={() => player.toggleMute()} aria-pressed={s.muted} aria-label={s.muted ? "Nyalakan suara" : "Bisukan"}>{s.muted || s.volume === 0 ? <IMute /> : <IVol />}</button>
              <input type="range" min={0} max={1} step={0.02} value={s.muted ? 0 : s.volume} onChange={(e) => player.setVolume(Number(e.target.value))} aria-label="Volume" />
            </div>
            <div className="mp-list-h"><IList /> Playlist · {player.tracks.length} lagu</div>
            <ol className="mp-list">
              {player.tracks.map((t, i) => (
                <li key={t.id}>
                  <button type="button" className={i === s.index ? "cur" : ""} onClick={() => player.select(i)} aria-current={i === s.index ? "true" : undefined}>
                    <Cover track={t} /><span className="mp-li"><b>{t.title}</b><small>{t.artist}</small></span>
                    {i === s.index && s.playing ? <span className="mp-eq" aria-hidden="true"><i /><i /><i /><i /></span> : <span className="mp-n">{i + 1}</span>}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
