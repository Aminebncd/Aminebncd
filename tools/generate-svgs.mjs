// Génère les SVG animés du profil GitHub à partir des données réelles du portfolio.
import fs from "node:fs";

// Usage : node --experimental-strip-types tools/generate-svgs.mjs <chemin du dépôt portfolio>
const portfolio = process.argv[2] ?? "../portfolio";
const { stars, links, dust } = await import(new URL(`${portfolio}/src/data/constellation.ts`, `file://${process.cwd()}/`).href);
const out = new URL("../img", import.meta.url).pathname;

const themes = {
  dark: { bg: "#0b1017", line: "rgba(132,146,166,.22)", lit: "#4f8cff", project: "#4f8cff", problem: "#e8e4da", tech: "#7d8796", text: "#e9edf3", muted: "#8b95a4", dust: "#e8e4da", panel: "#0f1620", border: "#243041", ok: "#3fbf8a", warn: "#d9a441" },
  light: { bg: "#f7f8fa", line: "rgba(60,72,90,.22)", lit: "#195bd5", project: "#195bd5", problem: "#30363f", tech: "#8a93a1", text: "#12161c", muted: "#5a6472", dust: "#30363f", panel: "#ffffff", border: "#d9dde3", ok: "#1d8f5f", warn: "#a86f0b" },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const byId = new Map(stars.map((s) => [s.id, s]));

// Noms anglais pour le profil GitHub (rédigé en anglais).
const en = {
  fonds: "Fund platform", pts: "PassTheScent", mm: "MuscleMind", ss: "SyndicateSync", shop: "Precious metals e-commerce", extranet: "Member extranet",
  idem: "Idempotency", conc: "Concurrency", hooks: "Webhooks", offline: "Offline-first", docs: "Documents", legacy: "Legacy", agents: "AI agents", tenant: "Multi-tenant", pricing: "Indexed pricing",
};

function constellation(theme) {
  const c = themes[theme];
  const W = 1000, H = 760;
  const radius = { project: 6, problem: 4, tech: 2.6 };
  // Chemins d'impulsions : un projet vers chacun de ses voisins, projets pris tour à tour.
  const projects = stars.filter((s) => s.kind === "project");
  const cycle = 2.4;
  const total = cycle * projects.length;
  let pulses = "";
  projects.forEach((p, i) => {
    const neighbours = links.filter(([a, b]) => a === p.id || b === p.id).map(([a, b]) => byId.get(a === p.id ? b : a));
    neighbours.forEach((n, j) => {
      const begin = (i * cycle + j * 0.09).toFixed(2);
      const keyStart = (begin / total).toFixed(4);
      const keyEnd = Math.min(1, (Number(begin) + 1.1) / total).toFixed(4);
      pulses += `<circle r="3.4" fill="${c.lit}" opacity="0"><animate attributeName="cx" values="${p.x};${p.x};${n.x};${n.x}" keyTimes="0;${keyStart};${keyEnd};1" dur="${total}s" repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;.2 .7 .3 1;0 0 1 1"/><animate attributeName="cy" values="${p.y};${p.y};${n.y};${n.y}" keyTimes="0;${keyStart};${keyEnd};1" dur="${total}s" repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;.2 .7 .3 1;0 0 1 1"/><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;${keyStart};${((Number(keyStart) + Number(keyEnd)) / 2).toFixed(4)};${keyEnd};1" dur="${total}s" repeatCount="indefinite"/></circle>`;
    });
  });
  const labelX = (x) => (x > 720 ? x - 14 : x + 14);
  const anchor = (x) => (x > 720 ? "end" : "start");
  const starSvg = stars.map((s) => {
    const label = en[s.id] ?? s.label;
    const fill = c[s.kind];
    const font = s.kind === "project" ? `font: 600 17px ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif; fill:${c.text}` : s.kind === "problem" ? `font: 14px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; fill:${c.text}; opacity:.82` : `font: 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; fill:${c.muted}`;
    const halo = s.kind === "project" ? `<circle cx="${s.x}" cy="${s.y}" r="${radius.project * 3}" fill="${c.project}" opacity=".16"/>` : "";
    return `${halo}<circle cx="${s.x}" cy="${s.y}" r="${radius[s.kind]}" fill="${fill}"/><text x="${labelX(s.x)}" y="${s.y + 5}" text-anchor="${anchor(s.x)}" style="${font}">${esc(label)}</text>`;
  }).join("");
  const dustSvg = dust.map((d) => `<circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="${c.dust}" style="animation-delay:${d.delay}s"/>`).join("");
  const linkSvg = links.map(([a, b]) => `<line x1="${byId.get(a).x}" y1="${byId.get(a).y}" x2="${byId.get(b).x}" y2="${byId.get(b).y}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
<title id="t">Projects, problems solved and technologies</title>
<desc id="d">Each node is a real project, a problem it deals with, or a technology it uses. Links are real usages.</desc>
<style>
.dust circle{opacity:.12;animation:tw 6s ease-in-out infinite}
@keyframes tw{50%{opacity:.4}}
.links line{stroke:${c.line};stroke-width:1}
@media (prefers-reduced-motion: reduce){.dust circle{animation:none}.pulses{display:none}}
</style>
<rect width="${W}" height="${H}" rx="18" fill="${c.bg}"/>
<g class="dust">${dustSvg}</g>
<g class="links">${linkSvg}</g>
<g class="pulses">${pulses}</g>
<g>${starSvg}</g>
<g style="font: 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; fill:${c.muted}">
<circle cx="40" cy="726" r="5" fill="${c.project}"/><text x="52" y="730">projects</text>
<circle cx="150" cy="726" r="4" fill="${c.problem}"/><text x="161" y="730">problems solved</text>
<circle cx="300" cy="726" r="2.6" fill="${c.tech}"/><text x="310" y="730">technologies</text>
</g>
</svg>`;
}

function kyc(theme) {
  const c = themes[theme];
  const W = 1000, H = 460;
  const cols = [170, 470, 770];
  const actors = ["Application", "Database", "KYC provider"];
  const steps = [
    { from: 0, to: 1, label: "Case created · idempotency key idem-7f3a", state: "draft", tone: "lit" },
    { from: 0, to: 2, label: "Analysis request · idem-7f3a", state: "sent", tone: "lit" },
    { from: 2, to: 0, label: "Webhook #1 · analysis running", state: "running", tone: "lit" },
    { from: 2, to: 0, label: "Webhook #2 · analysis completed", state: "completed", tone: "ok" },
    { from: 2, to: 0, label: "Webhook #2 · replayed by the provider", state: "completed", tone: "warn", note: "already processed · no write" },
  ];
  const dur = 14;
  const stepAt = (i) => 0.6 + i * 2.2;
  const kt = (sec) => (sec / dur).toFixed(4);
  const appear = (i) => `<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${kt(stepAt(i))};${kt(stepAt(i) + 0.4)};${kt(dur - 0.6)};1" dur="${dur}s" repeatCount="indefinite"/>`;
  let body = "";
  steps.forEach((s, i) => {
    const y = 148 + i * 54;
    const x1 = cols[s.from], x2 = cols[s.to];
    const dir = x2 > x1 ? 1 : -1;
    const color = c[s.tone];
    const mid = (Math.min(x1, x2) + Math.max(x1, x2)) / 2;
    body += `<g opacity="0">${appear(i)}
<text x="${mid}" y="${y - 10}" text-anchor="middle" style="font: 14px ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif; fill:${c.text}"><tspan style="font: 600 12px ui-monospace, Menlo, Consolas, monospace; fill:${color}">${String(i + 1).padStart(2, "0")}  </tspan>${esc(s.label)}</text>
<line x1="${x1}" y1="${y}" x2="${x2 - dir * 9}" y2="${y}" stroke="${color}" stroke-width="2"/>
<path d="M${x2} ${y} l${-dir * 10} -5 v10 z" fill="${color}"/>
${s.note ? `<rect x="${mid - 120}" y="${y + 8}" width="240" height="22" rx="11" fill="none" stroke="${color}"/><text x="${mid}" y="${y + 23}" text-anchor="middle" style="font: 12px ui-monospace, Menlo, Consolas, monospace; fill:${color}">${esc(s.note)}</text>` : ""}
</g>`;
  });
  // Panneau d'état : une valeur visible par intervalle d'étape.
  let state = "";
  steps.forEach((s, i) => {
    const start = stepAt(i);
    const end = i < steps.length - 1 ? stepAt(i + 1) : dur - 0.6;
    state += `<text x="${W - 40}" y="64" text-anchor="end" opacity="0" style="font: 600 15px ui-monospace, Menlo, Consolas, monospace; fill:${c[s.tone === "warn" ? "ok" : s.tone]}">case: ${s.state}<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${kt(start)};${kt(start + 0.3)};${kt(end)};${kt(end + 0.01)};1" dur="${dur}s" repeatCount="indefinite"/></text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
<title id="t">Asynchronous KYC: a replayed webhook does not move the case backwards</title>
<desc id="d">Sequence between the application, its database and a KYC provider. The provider replays the completion webhook; the application recognises it as already processed. Fictitious data.</desc>
<rect width="${W}" height="${H}" rx="18" fill="${c.bg}"/>
<text x="40" y="44" style="font: 600 13px ui-monospace, Menlo, Consolas, monospace; fill:${c.muted}; letter-spacing:.12em">ASYNCHRONOUS KYC · REPLAYED WEBHOOK</text>
<text x="40" y="66" style="font: 13px ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif; fill:${c.muted}">Lock, re-read state, apply once. Fictitious data.</text>
${state}
${cols.map((x, i) => `<text x="${x}" y="98" text-anchor="middle" style="font: 12px ui-monospace, Menlo, Consolas, monospace; fill:${c.muted}; letter-spacing:.08em">${actors[i].toUpperCase()}</text><line x1="${x}" y1="106" x2="${x}" y2="${H - 30}" stroke="${c.border}" stroke-dasharray="4 5"/>`).join("")}
${body}
</svg>`;
}

for (const theme of ["dark", "light"]) {
  fs.writeFileSync(`${out}/constellation-${theme}.svg`, constellation(theme));
  fs.writeFileSync(`${out}/kyc-replay-${theme}.svg`, kyc(theme));
}
console.log("ok");
