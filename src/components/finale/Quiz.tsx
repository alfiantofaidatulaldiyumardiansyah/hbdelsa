"use client";
import { useState } from "react";
import { quiz, results } from "@/data/quiz";
import { Confetti } from "./Confetti";
import { chime, pop, wrong } from "@/lib/sfx";

/** Mini game pilihan ganda: satu pertanyaan per tahap, skor otomatis, hasil sesuai skor, bisa diulang. */
export function Quiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [boom, setBoom] = useState(0);
  const q = quiz[i];
  const choose = (k: number) => { if (pick !== null) return; setPick(k); if (k === q.answer) { setScore((s) => s + 1); chime(); } else wrong(); };
  const next = () => {
    pop(0.15);
    if (i + 1 >= quiz.length) { setDone(true); if (score === quiz.length) setBoom((b) => b + 1); } else { setI(i + 1); setPick(null); }
  };
  const again = () => { setI(0); setPick(null); setScore(0); setDone(false); };
  const res = results.find((r) => score >= r.min) ?? results[results.length - 1];
  return (
    <div className="fs scrolly">
      <Confetti run={boom} />
      <h2 className="fs-title">How Well Do You Know Me?</h2>
      {!done ? (
        <>
          <div className="qz-prog" role="progressbar" aria-valuemin={1} aria-valuemax={quiz.length} aria-valuenow={i + 1} aria-label={`Pertanyaan ${i + 1} dari ${quiz.length}`}>
            <div className="qz-bar"><i style={{ width: `${((i + (pick !== null ? 1 : 0)) / quiz.length) * 100}%` }} /></div>
            <span>Pertanyaan {i + 1} dari {quiz.length} · skor {score}</span>
          </div>
          <div className="qz-card" key={i}>
            <p className="qz-q">{q.q}</p>
            <ul className="qz-opts">
              {q.options.map((o, k) => (
                <li key={k}>
                  <button type="button" className={`qz-opt${pick !== null ? (k === q.answer ? " ok" : k === pick ? " bad" : " dim") : ""}`} onClick={() => choose(k)} disabled={pick !== null} aria-label={`${o}${pick !== null && k === q.answer ? ", jawaban benar" : ""}`}>{o}</button>
                </li>
              ))}
            </ul>
            <p className="qz-fb" role="status">{pick === null ? "\u00a0" : pick === q.answer ? `Tepat sekali. ${q.fact}` : `Hampir. ${q.fact}`}</p>
            {pick !== null && <button type="button" className="btn light" onClick={next}>{i + 1 >= quiz.length ? "See My Result" : "Next Question"}</button>}
          </div>
        </>
      ) : (
        <div className="qz-card result" aria-live="polite">
          <p className="qz-score">{score}<small> / {quiz.length}</small></p>
          <h3>{res.title}</h3>
          <p className="qz-res">{res.text}</p>
          <button type="button" className="btn light" onClick={again}>Let&rsquo;s Try Once More</button>
        </div>
      )}
    </div>
  );
}
