"use client";
import { useEffect, useRef, useState } from "react";
import { Book } from "./Book";
import { Finale } from "./Finale";
import { Gate } from "./Gate";
import { Scene, type Phase } from "./Scene";
import { Sparks } from "./Sparks";
import { MusicPlayer } from "./music/MusicPlayer";
import { player } from "@/lib/player";

type Stage = "scene" | "book" | "finale";

/** Alur: taman bibit -> petasan & Happy Birthday 18th -> sandi 0301 -> buku 3D. */
export function Experience() {
  const [stage, setStage] = useState<Stage>("scene");
  const [phase, setPhase] = useState<Phase>("idle");
  const [run, setRun] = useState(0);
  const [gate, setGate] = useState(false);
  const timer = useRef<number>(0);
  const [startStep, setStartStep] = useState(0);
  // pintasan uji: ?debug&stage=finale&step=N (tidak aktif tanpa parameter debug)
  useEffect(() => { const q = new URLSearchParams(window.location.search); if (!q.has("debug")) return; const st = q.get("stage"); if (st === "finale") { setStartStep(Number(q.get("step") ?? 0)); setPhase("party"); setStage("finale"); } if (st === "book") { setPhase("party"); setStage("book"); } }, []);

  useEffect(() => () => { window.clearTimeout(timer.current); }, []);

  const start = () => {
    if (phase !== "idle") return;
    setPhase("grow");
    void player.play();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => { setPhase("party"); setRun(1); }, reduce ? 0 : 3600);
  };
  const replay = () => { setGate(false); setRun(0); setPhase("idle"); setStage("scene"); };

  return (
    <>
      <Sparks />
      {(phase !== "idle" || stage !== "scene") && <MusicPlayer />}
      {stage === "scene" && <Scene phase={phase} run={run} onStart={start} onAgain={() => setRun((r) => r + 1)} onNext={() => setGate(true)} />}
      {gate && stage === "scene" && <Gate onCancel={() => setGate(false)} onPass={() => { setGate(false); setStage("book"); }} />}
      {stage === "book" && <Book onClosed={() => setStage("finale")} />}
      {stage === "finale" && <Finale key={startStep} start={startStep} onReplay={replay} />}
    </>
  );
}
