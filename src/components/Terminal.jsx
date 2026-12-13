import { useTypewriter } from "../hooks.js";
import { profile, skills } from "../data.js";

const stack = skills.flatMap((g) => g.items).slice(0, 4).map((s) => `"${s.replace(" (learning)", "")}"`).join(", ");
const FULL = [
  "$ whoami",
  profile.name.toLowerCase().replace(" ", "_"),
  "$ cat profile.json",
  "{",
  `  "role": "${profile.role}",`,
  `  "education": "B.Tech ECE, RGUKT Basar",`,
  `  "stack": [${stack}],`,
  `  "status": "learning Spring Boot"`,
  "}",
  "$ ",
].join("\n");

const colour = (line) =>
  line.startsWith("$") ? <span className="t-prompt">{line}</span> :
  line.split(/("[^"]*")/).map((p, i) => (p.startsWith('"') ? <span key={i} className="t-str">{p}</span> : <span key={i}>{p}</span>));

export default function Terminal() {
  const shown = useTypewriter(FULL, 20).split("\n");
  return (
    <div className="term" aria-label="Terminal showing profile summary">
      <div className="term-bar"><i /><i /><i /><span>shravani@portfolio:~</span></div>
      <pre>{shown.map((l, i) => <div key={i}>{colour(l)}{i === shown.length - 1 && <b className="caret" />}</div>)}</pre>
    </div>
  );
}
