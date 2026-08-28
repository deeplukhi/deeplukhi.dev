import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface TermEntry {
  kind: "info" | "cmd" | "out";
  text: string;
}

const session: { cmd: string; out: string[] }[] = [
  { cmd: "npx create-deep-lukhi --stack full", out: ["✓ scaffolding project...", "  → react + typescript + tailwind"] },
  { cmd: "npm install express django cloudflare-workers", out: ["added 347 packages in 2.1s", "  52 packages are looking for funding"] },
  { cmd: "docker compose up -d postgres redis", out: ["✓ postgres  — healthy", "✓ redis     — connected"] },
  { cmd: "grep -r 'expertise' ./src --include=*.ts", out: ["DSA, System-Design, OOP, AI-Integration"] },
  { cmd: "cat stack.config.json | jq '.skills'", out: ['{ "languages": ["C++","TS","Python"],', '  "backend":  ["Node","Django","Supabase"],', '  "tools":    ["Docker","Git","Linux"] }'] },
  { cmd: "echo $STATUS", out: ["open to work ✓"] },
  { cmd: "git log --oneline -5", out: ["a3f1c2e feat: cloudflare workers integration", "b7d4a19 fix: postgres connection pool", "e2c8f03 refactor: express middleware chain", "9a1b5d7 feat: django REST endpoints", "c4e6f82 init: project scaffold"] },
  { cmd: "cargo build --release 2>&1 | tail -1", out: ["   Finished release [optimized] target(s) in 14.2s"] },
  { cmd: "python -m pytest tests/ -v", out: ["tests/test_dsa.py::test_linked_list PASSED", "tests/test_dsa.py::test_binary_tree PASSED", "tests/test_api.py::test_auth_flow  PASSED", "  18 passed in 0.42s"] },
  { cmd: "cmake --build build --config Release", out: ["[100%] Built target cli_engine", "✓ build successful — 3.7s"] },
  { cmd: "kubectl get pods -n production", out: ["api-server-7d4f   1/1  Running", "worker-3a9c       1/1  Running", "redis-0           1/1  Running"] },
  { cmd: "terraform plan -out=plan.tfplan", out: ["Plan: 5 to add, 2 to change, 0 to destroy.", "✓ plan saved"] },
  { cmd: "npm run lint && npm run typecheck", out: ["✓ 0 errors, 0 warnings", "✓ typecheck passed"] },
  { cmd: "gh pr create --title 'feat: system design'", out: ["✓ Pull request created", "  → #42 feat: system design"] },
  { cmd: "curl -s localhost:3000/api/health | jq", out: ['{ "status": "ok", "uptime": "14d 7h 23m" }'] },
  { cmd: "ab -n 1000 -c 50 localhost:3000/", out: ["Requests per second:  4,231.57", "Time per request:     11.82ms"] },
  { cmd: "webpack --mode production --stats errors-only", out: ["✓ bundle size: 142kb (gzipped)"] },
  { cmd: "prisma migrate deploy", out: ["✓ 3 migrations applied", "✓ database up to date"] },
  { cmd: "redis-cli ping", out: ["PONG"] },
  { cmd: "node --max-old-space-size=4096 dist/server.js", out: ["✓ server listening on :3000", "✓ connected to postgres", "✓ redis cache ready"] },
  { cmd: "docker stats --no-stream --format '{{.Name}} {{.CPUPerc}}'", out: ["postgres  0.42%", "redis     0.08%", "api       1.23%"] },
  { cmd: "date '+%Y-%m-%d %H:%M:%S'", out: ["2026-08-27 14:32:07"] },
  { cmd: "whoami && hostname", out: ["deep@portfolio", "dev-machine"] },
];

const CHAR_BATCH = 8;
const BATCH_MS = 8;
const POST_CMD = 30;
const POST_OUT = 200;

export default function TerminalWindow() {
  const [lines, setLines] = useState<TermEntry[]>([]);
  const [phase, setPhase] = useState<"boot" | "type" | "out">("boot");
  const [cmdIdx, setCmdIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [cursorOn, setCursorOn] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const maxLines = 30;

  useEffect(() => {
    const id = setInterval(() => setCursorOn((v) => !v), 420);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, phase]);

  // boot
  useEffect(() => {
    if (phase !== "boot") return;
    const t = setTimeout(() => {
      setLines([{ kind: "info", text: "deep@portfolio ~ zsh" }]);
      setPhase("type");
    }, 300);
    return () => clearTimeout(t);
  }, [phase]);

  // type
  useEffect(() => {
    if (phase !== "type") return;
    const cmd = session[cmdIdx % session.length].cmd;
    if (charIdx < cmd.length) {
      const t = setTimeout(() => setCharIdx((i) => Math.min(i + CHAR_BATCH, cmd.length)), BATCH_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase("out"), POST_CMD);
    return () => clearTimeout(t);
  }, [phase, cmdIdx, charIdx]);

  // out
  useEffect(() => {
    if (phase !== "out") return;
    const { cmd, out } = session[cmdIdx % session.length];
    setLines((prev) => {
      const next = [
        ...prev,
        { kind: "cmd" as const, text: cmd },
        ...out.map((text) => ({ kind: "out" as const, text })),
      ];
      return next.length > maxLines ? next.slice(next.length - maxLines) : next;
    });
    const t = setTimeout(() => {
      setCmdIdx((i) => i + 1);
      setCharIdx(0);
      setPhase("type");
    }, POST_OUT);
    return () => clearTimeout(t);
  }, [phase, cmdIdx]);

  const currentCmd = session[cmdIdx % session.length].cmd;

  return (
    <motion.div
      className="terminal-window"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="terminal-titlebar">
        <div className="terminal-dots">
          <span className="terminal-dot red" />
          <span className="terminal-dot yellow" />
          <span className="terminal-dot green" />
        </div>
        <span className="terminal-title-text">deep@portfolio ~ zsh</span>
      </div>

      <div className="terminal-body" ref={scrollRef}>
        {lines.map((entry, i) => (
          <div key={i} className={
            entry.kind === "out" ? "terminal-output" :
            entry.kind === "info" ? "terminal-info" :
            "terminal-command-line"
          }>
            {entry.kind === "cmd" && <span className="terminal-prompt">❯ </span>}
            <span className={
              entry.kind === "out" ? "terminal-output-text" :
              entry.kind === "info" ? "terminal-info-text" :
              "terminal-cmd"
            }>
              {entry.text}
            </span>
          </div>
        ))}

        {phase === "type" && (
          <div className="terminal-command-line">
            <span className="terminal-prompt">❯ </span>
            <span className="terminal-cmd">{currentCmd.slice(0, charIdx)}</span>
            <span className="terminal-cursor" style={{ opacity: cursorOn ? 1 : 0 }}>▌</span>
          </div>
        )}

        {phase === "boot" && (
          <div className="terminal-command-line">
            <span className="terminal-prompt">❯ </span>
            <span className="terminal-cursor" style={{ opacity: cursorOn ? 1 : 0 }}>▌</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
