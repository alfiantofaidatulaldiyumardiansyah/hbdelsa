"use client";
import { useMemo, useState } from "react";
import { StarField } from "./finale/StarField";
import { Petals } from "./finale/Petals";
import { NavDrawer, type StepDef } from "./finale/NavDrawer";
import { Landing } from "./finale/Landing";
import { Memories } from "./finale/Memories";
import { Timeline } from "./finale/Timeline";
import { Reasons } from "./finale/Reasons";
import { Moments } from "./finale/Moments";
import { Letter } from "./finale/Letter";
import { Bottle } from "./finale/Bottle";
import { Bucket } from "./finale/Bucket";
import { Quiz } from "./finale/Quiz";
import { Cake } from "./finale/Cake";
import { Wishes } from "./finale/Wishes";
import { Gift } from "./finale/Gift";
import { Treasure } from "./finale/Treasure";
import { FinalWishes } from "./finale/FinalWishes";
import { StepNav } from "./StepNav";
import { Deco } from "./Sea";
import { IMenu } from "./music/Icons";
import { flip } from "@/lib/sfx";

const STEPS: StepDef[] = [
  { id: "birthday", label: "Happy Birthday 18th", group: "Awal" },
  { id: "memories", label: "Fragments of Beautiful Moments", group: "Kenangan" },
  { id: "timeline", label: "Every Moment Led Us Here", group: "Kenangan" },
  { id: "reasons", label: "Twelve Little Reasons", group: "Kenangan" },
  { id: "moments", label: "Moments We Keep", group: "Kenangan" },
  { id: "letter", label: "A Letter Written from the Heart", group: "Pesan" },
  { id: "bottle", label: "A Message Across the Ocean", group: "Pesan" },
  { id: "bucket", label: "Little Dreams, Beautiful Moments", group: "Pesan" },
  { id: "quiz", label: "How Well Do You Know Me?", group: "Bermain" },
  { id: "cake", label: "Make a Wish", group: "Bermain" },
  { id: "wishes", label: "All the Wishes I Keep for You", group: "Kejutan" },
  { id: "gift", label: "Something Special Awaits", group: "Kejutan" },
  { id: "treasure", label: "Hidden Treasure", group: "Kejutan" },
  { id: "final", label: "Until Another Beautiful Chapter", group: "Kejutan" },
];
const GROUPS = Array.from(new Set(STEPS.map((s) => s.group)));

/** 14 tahap berurutan setelah buku tertutup, dengan laci navigasi berkelompok. */
export function Finale({ onReplay, start = 0 }: { onReplay: () => void; start?: number }) {
  const [s, setS] = useState(start);
  const [menu, setMenu] = useState(false);
  const [visited, setVisited] = useState<Set<number>>(() => new Set([start]));
  const go = (n: number) => { if (n < 0 || n >= STEPS.length) return; flip(); setS(n); setMenu(false); setVisited((v) => new Set(v).add(n)); };
  const next = () => go(s + 1);
  const node = useMemo(() => {
    switch (STEPS[s].id) {
      case "birthday": return <Landing onNext={() => go(s + 1)} />;
      case "memories": return <Memories />;
      case "timeline": return <Timeline />;
      case "reasons": return <Reasons />;
      case "moments": return <Moments />;
      case "letter": return <Letter onNext={() => go(s + 1)} />;
      case "bottle": return <Bottle />;
      case "bucket": return <Bucket />;
      case "quiz": return <Quiz />;
      case "cake": return <Cake onNext={() => go(s + 1)} />;
      case "wishes": return <Wishes />;
      case "gift": return <Gift onNext={() => go(s + 1)} />;
      case "treasure": return <Treasure />;
      default: return <FinalWishes onReplay={onReplay} />;
    }
  }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  const group = GROUPS.indexOf(STEPS[s].group);

  return (
    <div className="fin">
      <StarField />
      <Petals />
      <Deco items={[{ k: "whale", size: 120, cls: "swim whale-bg", t: 14, style: { bottom: "11svh", left: "-140px", opacity: 0.28 } }]} />
      <header className="hud-top">
        <button type="button" className="menu-btn" onClick={() => setMenu(true)} aria-label="Buka daftar bagian" aria-expanded={menu}><IMenu /><span className="menu-l">{String(s + 1).padStart(2, "0")} · {STEPS[s].label}</span></button>
      </header>
      <main className="fin-step" key={s}>{node}</main>
      <StepNav items={GROUPS} active={group} onSelect={(g) => go(STEPS.findIndex((x) => x.group === GROUPS[g]))}
        onPrev={() => go(s - 1)} onNext={next} prevOff={s === 0} nextOff={s === STEPS.length - 1} counter={`${s + 1} / ${STEPS.length}`} />
      {menu && <NavDrawer steps={STEPS} current={s} visited={visited} onSelect={go} onClose={() => setMenu(false)} />}
    </div>
  );
}
