"use client";
import type { ReactNode } from "react";
import { Deco, type DecoItem } from "./Sea";
import { useBook } from "./BookCtx";
import { birthday, wish } from "@/data/birthday-content";
import { photos } from "@/data/photos";
import { albumPraise, albumWords } from "@/data/album";
import { groupParas } from "@/lib/paginate";

export type PageDef = { ch: string; hard?: boolean; node: (idx: number) => ReactNode };
export type Opts = { budget: number; first: number; s: number };

const SETS: DecoItem[][] = [
  [{ k: "bloom", size: 15, t: 12, style: { top: "1.5cqw", left: "1.5cqw" } }, { k: "cloud", size: 24, t: 16, style: { top: "1cqw", right: "2cqw" } }, { k: "forget", size: 13, t: 10, style: { bottom: "1.5cqw", right: "2cqw" } }, { k: "fish", size: 17, t: 7, style: { bottom: "2cqw", left: "2cqw" } }],
  [{ k: "forget", size: 14, t: 11, style: { top: "1.5cqw", right: "2cqw" } }, { k: "jelly", size: 12, t: 9, style: { top: "1cqw", left: "2cqw" } }, { k: "star", size: 12, t: 13, style: { bottom: "1.5cqw", left: "2.5cqw" } }, { k: "bloom", size: 14, t: 12, style: { bottom: "1.5cqw", right: "2cqw" } }],
  [{ k: "cloud", size: 22, t: 15, style: { top: "1cqw", left: "2cqw" } }, { k: "bloom", size: 14, t: 12, style: { top: "2cqw", right: "2cqw" } }, { k: "whale", size: 22, t: 9, style: { bottom: "1.5cqw", left: "2cqw" } }, { k: "forget", size: 12, t: 10, style: { bottom: "2cqw", right: "3cqw" } }],
];

function Paper({ idx, children, tight }: { idx: number; children: ReactNode; tight?: boolean }) {
  return (
    <div className={`paper ${idx % 2 ? "r" : "l"}`}>
      <Deco items={SETS[idx % SETS.length]} unit="cqw" />
      <div className={`pc${tight ? " tight" : ""}`}>{children}</div>
      <span className="pn">{idx}</span>
    </div>
  );
}

const Text = ({ idx, title, paras, sign, lead }: { idx: number; title?: string; paras: string[]; sign?: string; lead?: boolean }) => (
  <Paper idx={idx}>
    {title && <h2 className="t-title">{title}</h2>}
    {paras.map((t, i) => <p key={i} className={lead && i === 0 ? "t-p lead" : "t-p"}>{t}</p>)}
    {sign && <p className="t-sign">— {sign}</p>}
  </Paper>
);

const SLOT3 = [{ l: 1, t: 0, w: 38, r: -4 }, { l: 44, t: 5, w: 36, r: 3 }, { l: 22, t: 50, w: 38, r: -2 }];
const SLOT4 = [{ l: 0, t: 0, w: 37, r: -3 }, { l: 43, t: 3, w: 37, r: 3 }, { l: 2, t: 54, w: 37, r: 2 }, { l: 43, t: 57, w: 37, r: -3 }];

function Album({ idx, group, s }: { idx: number; group: number; s: number }) {
  const starts = [0, 3, 6, 9];
  const from = starts[group], n = group === 3 ? 4 : 3;
  const slots = n === 4 ? SLOT4 : SLOT3;
  return (
    <Paper idx={idx} tight>
      <div className="coll" style={{ ["--s" as string]: s }}>
        <div className="collin">
        {Array.from({ length: n }, (_, k) => {
          const ph = photos[from + k], s = slots[k];
          return (
            <figure key={ph.id} className="pol" style={{ left: `${s.l}cqw`, top: `${s.t}cqw`, width: `${s.w}cqw`, ["--r" as string]: `${s.r}deg` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ph.src} alt={`Foto Elsa ${from + k + 1}`} loading="lazy" draggable={false} />
              <figcaption>{albumWords[group][k]}</figcaption>
            </figure>
          );
        })}
        </div>
      </div>
      <p className="coll-cap">{albumPraise[group]}</p>
    </Paper>
  );
}

function Closing({ idx }: { idx: number }) {
  const { goto, last } = useBook();
  return (
    <Paper idx={idx}>
      <figure className="cl-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/elsa-selfie-05.jpeg" alt="Foto Elsa" loading="lazy" draggable={false} />
      </figure>
      <h2 className="cl-h">{birthday.closing}</h2>
      <p className="cl-date">{birthday.dateLong}</p>
      {birthday.signature && <p className="t-sign">— {birthday.signature}</p>}
      <button type="button" className="cl-btn" onClick={() => goto(last)}>Close the Book</button>
    </Paper>
  );
}

export function buildPages(o: Opts = { budget: 470, first: 470, s: 1 }): PageDef[] {
  const P: PageDef[] = [];
  const add = (ch: string, node: (i: number) => ReactNode, hard = false) => P.push({ ch, node, hard });
  add("Sampul", () => (
    <div className="cover">
      <Deco unit="cqw" items={[{ k: "cloud", size: 34, t: 16, style: { top: "5cqw", left: "4cqw" } }, { k: "whale", size: 40, t: 9, style: { bottom: "20cqw", right: "4cqw" } }, { k: "forget", size: 20, t: 10, style: { bottom: "6cqw", left: "8cqw" } }, { k: "bloom", size: 22, t: 12, style: { bottom: "4cqw", left: "34cqw" } }, { k: "forget", size: 16, t: 11, style: { bottom: "8cqw", right: "10cqw" } }, { k: "jelly", size: 16, t: 8, style: { top: "30cqw", right: "8cqw" } }]} />
      <div className="cv-in">
        <p className="cv-eyebrow">{birthday.dateDisplay}</p>
        <h1 className="cv-title">{birthday.title}</h1>
        <p className="cv-name">{birthday.firstName}</p>
        <p className="cv-tag">{birthday.tagline}</p>
      </div>
    </div>
  ), true);
  add("Untuk Elsa", (i) => (
    <Paper idx={i}>
      <div className="intro">
        <p className="t-title big">A little universe</p>
        <p className="t-title big">made just for you.</p>
        <Deco unit="cqw" items={[{ k: "whale", size: 40, t: 9, style: { position: "relative", margin: "6cqw auto 0" } }]} />
      </div>
    </Paper>
  ));
  const wg = groupParas(wish.paragraphs, o.budget, o.first);
  wg.forEach((g, i) => add("Semoga", (n) => <Text idx={n} title={i === 0 ? wish.title : undefined} paras={g} lead={i === 0} sign={i === wg.length - 1 ? birthday.signature ?? undefined : undefined} />));
  for (let g = 0; g < 4; g++) add("Album", (n) => <Album idx={n} group={g} s={o.s} />);
  add("Penutup", (n) => <Closing idx={n} />);
  if ((P.length + 1) % 2) add("Penutup", (n) => <Paper idx={n}><div className="intro"><Deco unit="cqw" items={[{ k: "jelly", size: 26, t: 8, style: { position: "relative", margin: "0 auto" } }]} /><p className="t-title big" style={{ fontSize: "9cqw", textWrap: "balance" }}>{birthday.firstName}</p><p className="cv-eyebrow dark">{birthday.dateDisplay}</p></div></Paper>);
  add("Sampul", () => (
    <div className="cover back">
      <Deco unit="cqw" items={[{ k: "bloom", size: 26, t: 12, style: { top: "8cqw", left: "8cqw" } }, { k: "forget", size: 22, t: 10, style: { bottom: "10cqw", right: "8cqw" } }, { k: "star", size: 16, t: 13, style: { bottom: "12cqw", left: "14cqw" } }]} />
      <div className="cv-in"><p className="cv-eyebrow">{birthday.dateDisplay}</p><p className="cv-name small">{birthday.firstName}</p></div>
    </div>
  ), true);
  return P;
}
