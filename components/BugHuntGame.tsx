"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const FAKE_CODE_LINES = [
  "const router = createBrowserRouter([",
  "  { path: '/', element: <App /> },",
  "  { path: '/dashboard', element: <Dashboard /> },",
  "]);",
  "",
  "export async function fetchMetrics(orgId: string) {",
  "  const res = await fetch(`/api/orgs/${orgId}/metrics`);",
  "  if (!res.ok) throw new Error('fetch failed');",
  "  return res.json() as Promise<MetricPayload>;",
  "}",
  "",
  "const pipeline = new Pipeline({",
  "  stages: ['lint', 'test', 'build', 'deploy'],",
  "  concurrency: 2,",
  "  failFast: true,",
  "});",
  "",
  "function useWebSocket(url: string) {",
  "  const wsRef = useRef<WebSocket | null>(null);",
  "  useEffect(() => {",
  "    wsRef.current = new WebSocket(url);",
  "    return () => wsRef.current?.close();",
  "  }, [url]);",
  "  return wsRef;",
  "}",
  "",
  "interface Deployment {",
  "  id: string;",
  "  status: 'pending' | 'running' | 'success' | 'failed';",
  "  startedAt: Date;",
  "  artifacts: string[];",
  "}",
  "",
  "const db = mongoose.createConnection(process.env.MONGO_URI!);",
  "db.on('error', (err) => logger.error('db connect', err));",
  "db.once('open', () => logger.info('db ready'));",
  "",
  "export const healthCheck = async (req: Request, res: Response) => {",
  "  const dbState = mongoose.connection.readyState;",
  "  res.json({ status: 'ok', db: dbState === 1 });",
  "};",
  "",
  "const s3 = new S3Client({ region: process.env.AWS_REGION });",
  "async function uploadArtifact(key: string, body: Buffer) {",
  "  return s3.send(new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: body }));",
  "}",
];

const GAME_DURATION = 30;
const LINE_SPEED_MS = 900;
const BUG_CHANCE = 0.22;
const MAX_LINES_VISIBLE = 12;

interface GameLine {
  id: number;
  text: string;
  hasBug: boolean;
  squashed: boolean;
  missed: boolean;
}

type GameStatus = "idle" | "playing" | "passed" | "failed";

let lineCounter = 0;

function generateLine(codePool: string[]): GameLine {
  const text = codePool[Math.floor(Math.random() * codePool.length)];
  return {
    id: lineCounter++,
    text,
    hasBug: Math.random() < BUG_CHANCE,
    squashed: false,
    missed: false,
  };
}

export default function BugHuntGame() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-10%" });

  const [status, setStatus] = useState<GameStatus>("idle");
  const [lines, setLines] = useState<GameLine[]>([]);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [totalBugs, setTotalBugs] = useState(0);
  const [flash, setFlash] = useState<"hit" | "miss" | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const linesRef = useRef<GameLine[]>([]);

  linesRef.current = lines;

  const stopGame = useCallback((reason: "time" | "bugs") => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    intervalRef.current = null;
    timerRef.current = null;

    setLines((prev) => {
      const finalMissed = prev.filter((l) => l.hasBug && !l.squashed).length;
      const finalScore = prev.filter((l) => l.squashed).length;
      setStatus(finalMissed > 3 || reason === "bugs" ? "failed" : "passed");
      return prev;
    });
  }, []);

  const startGame = useCallback(() => {
    lineCounter = 0;
    setScore(0);
    setMissed(0);
    setTimeLeft(GAME_DURATION);
    setTotalBugs(0);
    setFlash(null);
    setStatus("playing");

    // Seed initial lines
    const initial: GameLine[] = Array.from({ length: 6 }, () =>
      generateLine(FAKE_CODE_LINES)
    );
    setLines(initial);
    setTotalBugs(initial.filter((l) => l.hasBug).length);

    // Add a new line every interval, shift old ones
    intervalRef.current = setInterval(() => {
      const newLine = generateLine(FAKE_CODE_LINES);

      setLines((prev) => {
        // Mark lines that scroll off as missed if they have uncaught bugs
        const updated = prev.map((l, i) => {
          if (i === 0 && l.hasBug && !l.squashed) {
            setMissed((m) => {
              const next = m + 1;
              if (next > 4) {
                stopGame("bugs");
              }
              return next;
            });
            return { ...l, missed: true };
          }
          return l;
        });
        const trimmed = updated.slice(1);
        return [...trimmed, newLine];
      });

      if (newLine.hasBug) {
        setTotalBugs((t) => t + 1);
      }
    }, LINE_SPEED_MS);

    // Countdown timer
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          stopGame("time");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, [stopGame]);

  const squashBug = useCallback((lineId: number) => {
    setLines((prev) =>
      prev.map((l) => {
        if (l.id === lineId && l.hasBug && !l.squashed && !l.missed) {
          setScore((s) => s + 1);
          setFlash("hit");
          setTimeout(() => setFlash(null), 300);
          return { ...l, squashed: true };
        }
        return l;
      })
    );
  }, []);

  const clickLine = useCallback(
    (line: GameLine) => {
      if (status !== "playing") return;
      if (line.hasBug && !line.squashed && !line.missed) {
        squashBug(line.id);
      } else if (!line.hasBug) {
        setFlash("miss");
        setTimeout(() => setFlash(null), 300);
      }
    },
    [status, squashBug]
  );

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const passRate =
    totalBugs > 0 ? Math.round((score / totalBugs) * 100) : 100;
  const buildPassed = status === "passed";
  const buildFailed = status === "failed";

  return (
    <section id="game" ref={sectionRef} className="py-24 px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="space-y-16"
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-green tracking-widest uppercase">
            stage:04 /
          </span>
          <h2 className="text-2xl sm:text-3xl font-mono font-bold text-text">TEST</h2>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="space-y-4">
          <p className="text-text-muted font-sans text-sm max-w-lg">
            Code review simulator. Bugs scroll by — tap them before they escape.
            Miss more than 4 and the build fails.
          </p>

          {/* Game terminal */}
          <div
            className={`rounded-xl overflow-hidden border transition-colors duration-300 panel-glow ${
              flash === "hit"
                ? "border-green/60"
                : flash === "miss"
                  ? "border-red/40"
                  : "border-border"
            }`}
            style={{ background: "#11181E" }}
          >
            {/* Terminal chrome */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-panel-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red opacity-80" />
                <span className="w-3 h-3 rounded-full bg-amber opacity-80" />
                <span className="w-3 h-3 rounded-full bg-green opacity-80" />
                <span className="ml-2 text-xs font-mono text-text-dim">
                  $ npm run test --watch
                </span>
              </div>

              {/* Stats bar */}
              {status === "playing" && (
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-green">✓ {score}</span>
                  <span className="text-red">✗ {missed}/4</span>
                  <span
                    className={`tabular-nums ${
                      timeLeft < 10 ? "text-red animate-pulse" : "text-amber"
                    }`}
                  >
                    {timeLeft}s
                  </span>
                </div>
              )}

              {status !== "idle" && status !== "playing" && (
                <span
                  className={`text-xs font-mono ${buildPassed ? "text-green" : "text-red"}`}
                >
                  {buildPassed ? "● BUILD PASSED" : "✗ BUILD FAILED"}
                </span>
              )}
            </div>

            {/* Game area */}
            <div className="relative h-72 overflow-hidden">
              {/* Idle state */}
              {status === "idle" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <div className="text-center">
                    <p className="font-mono text-text-dim text-sm mb-1">
                      JEST test runner ready
                    </p>
                    <p className="text-xs text-text-dim font-mono">
                      Squash bugs before they scroll past
                    </p>
                  </div>
                  <button
                    onClick={startGame}
                    className="px-5 py-2 bg-green text-bg font-mono text-sm font-semibold rounded-lg hover:bg-green/90 transition-colors duration-200"
                  >
                    › Run tests
                  </button>
                </div>
              )}

              {/* Playing state */}
              {status === "playing" && (
                <div className="p-4 font-mono text-sm h-full overflow-hidden">
                  <AnimatePresence initial={false}>
                    {lines.slice(-MAX_LINES_VISIBLE).map((line) => (
                      <motion.div
                        key={line.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: line.missed ? 0.2 : 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => clickLine(line)}
                        className={`leading-6 cursor-pointer group select-none rounded px-1 -mx-1 transition-colors duration-150 ${
                          line.hasBug && !line.squashed && !line.missed
                            ? "hover:bg-red/10"
                            : ""
                        }`}
                      >
                        {line.text === "" ? (
                          <span>&nbsp;</span>
                        ) : (
                          <span className={line.squashed ? "line-through text-text-dim" : "text-text-muted"}>
                            {line.text}
                            {line.hasBug && !line.squashed && !line.missed && (
                              <span className="ml-2 text-red text-xs font-bold bg-red/10 px-1.5 py-0.5 rounded border border-red/30 group-hover:bg-red/20 transition-colors">
                                [BUG]
                              </span>
                            )}
                            {line.squashed && (
                              <span className="ml-2 text-green text-xs">
                                ✓ fixed
                              </span>
                            )}
                          </span>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}

              {/* Result state */}
              {(status === "passed" || status === "failed") && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6">
                  <div className="text-center space-y-2">
                    <p
                      className={`font-mono text-2xl font-bold ${
                        buildPassed ? "text-green glow-green" : "text-red"
                      }`}
                    >
                      {buildPassed ? "● TESTS PASSED" : "✗ BUILD FAILED"}
                    </p>
                    <div className="flex items-center justify-center gap-6 text-sm font-mono mt-3">
                      <div className="text-center">
                        <p className="text-text-dim text-xs mb-0.5">squashed</p>
                        <p className="text-green text-xl font-bold">{score}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-text-dim text-xs mb-0.5">escaped</p>
                        <p className="text-red text-xl font-bold">{missed}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-text-dim text-xs mb-0.5">pass rate</p>
                        <p
                          className={`text-xl font-bold ${
                            passRate >= 70 ? "text-green" : "text-amber"
                          }`}
                        >
                          {passRate}%
                        </p>
                      </div>
                    </div>
                    <p className="text-xs font-mono text-text-dim mt-2">
                      {buildPassed
                        ? "All checks passed — ready to merge"
                        : "Too many bugs escaped — fix and re-run"}
                    </p>
                  </div>
                  <button
                    onClick={startGame}
                    className="px-5 py-2 border border-border text-text-muted font-mono text-sm rounded-lg hover:border-green/40 hover:text-text transition-colors duration-200"
                  >
                    $ npm run test --watch
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
