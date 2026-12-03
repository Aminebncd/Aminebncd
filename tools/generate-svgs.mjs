// Génère les visuels animés du README de profil.
// Usage : node tools/generate-svgs.mjs
import fs from "node:fs";

const out = new URL("../img/", import.meta.url).pathname;
const MONO = "ui-monospace, 'JetBrains Mono', SFMono-Regular, Menlo, Consolas, monospace";
const SANS = "ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const C = { bg: "#06090e", panel: "#0b1118", line: "#1b2633", grid: "#13202d", blue: "#4f8cff", cyan: "#5fe3ff", text: "#e9edf3", muted: "#7f8a99", ok: "#3fbf8a", warn: "#d9a441" };

// Pseudo-aléatoire déterministe pour que le rendu ne change pas à chaque génération.
function random(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const corners = (x, y, w, h, s = 18, color = C.cyan) =>
  `<g stroke="${color}" stroke-width="2" fill="none" opacity=".9">
<path d="M${x} ${y + s}V${y}H${x + s}"/><path d="M${x + w - s} ${y}H${x + w}V${y + s}"/>
<path d="M${x} ${y + h - s}V${y + h}H${x + s}"/><path d="M${x + w - s} ${y + h}H${x + w}V${y + h - s}"/></g>`;

function header() {
  const W = 1000, H = 320;
  const next = random(7);
  const stars = Array.from({ length: 70 }, () => `<circle cx="${(next() * W) | 0}" cy="${(next() * H) | 0}" r="${(0.5 + next()).toFixed(1)}" fill="${C.text}" opacity="${(0.15 + next() * 0.35).toFixed(2)}"><animate attributeName="opacity" values=".1;.6;.1" dur="${(3 + next() * 5).toFixed(1)}s" begin="${(next() * 4).toFixed(1)}s" repeatCount="indefinite"/></circle>`).join("");
  // Grille en perspective au sol.
  let grid = "";
  for (let i = -12; i <= 12; i += 1) grid += `<line x1="${500 + i * 18}" y1="200" x2="${500 + i * 120}" y2="${H}"/>`;
  for (let j = 0; j < 7; j += 1) { const y = 200 + Math.pow(j / 6, 1.8) * 120; grid += `<line x1="0" y1="${y.toFixed(1)}" x2="${W}" y2="${y.toFixed(1)}"/>`; }
  const name = "MOHAMED AMINE BOUNACHADA";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Mohamed Amine Bounachada, backend-focused full-stack developer, Strasbourg">
<defs>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.bg}" stop-opacity="1"/><stop offset=".55" stop-color="${C.bg}" stop-opacity="0"/></linearGradient>
<linearGradient id="scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cyan}" stop-opacity="0"/><stop offset=".5" stop-color="${C.cyan}" stop-opacity=".18"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="${C.blue}" stop-opacity=".28"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
<clipPath id="type"><rect x="0" y="150" height="40" width="0"><animate attributeName="width" values="0;0;1000;1000" keyTimes="0;.1;.45;1" dur="9s" repeatCount="indefinite"/></rect></clipPath>
<pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity=".25"/></pattern>
</defs>
<rect width="${W}" height="${H}" rx="16" fill="${C.bg}"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
${stars}
<g stroke="${C.grid}" stroke-width="1">${grid}<animateTransform attributeName="transform" type="translate" values="0 0;0 6;0 0" dur="6s" repeatCount="indefinite"/></g>
<rect width="${W}" height="${H}" fill="url(#fade)"/>
<g font-family="${MONO}" font-size="12" fill="${C.muted}" letter-spacing="2">
<text x="40" y="44">SYS://PROFILE</text><text x="${W - 40}" y="44" text-anchor="end">48.58°N · 7.75°E · STRASBOURG</text>
<text x="40" y="${H - 28}">PHP // SYMFONY // FINTECH // KYC</text>
<text x="${W - 40}" y="${H - 28}" text-anchor="end"><tspan fill="${C.ok}">●</tspan> ONLINE</text>
</g>
<g font-family="${MONO}" font-weight="700" text-anchor="middle">
<text x="500" y="128" font-size="46" fill="${C.cyan}" opacity=".55" transform="translate(-2 0)">${name}<animate attributeName="opacity" values="0;0;.7;0;0" keyTimes="0;.62;.63;.66;1" dur="5s" repeatCount="indefinite"/></text>
<text x="500" y="128" font-size="46" fill="#ff4f7b" opacity="0" transform="translate(2 0)">${name}<animate attributeName="opacity" values="0;0;.6;0;0" keyTimes="0;.62;.63;.66;1" dur="5s" repeatCount="indefinite"/></text>
<text x="500" y="128" font-size="46" fill="${C.text}">${name}</text>
</g>
<g clip-path="url(#type)" font-family="${MONO}" font-size="17" text-anchor="middle" fill="${C.blue}">
<text x="500" y="176">&gt; backend-focused full-stack developer · building reliable financial software_</text>
</g>
<rect x="0" y="-80" width="${W}" height="80" fill="url(#scan)"><animate attributeName="y" values="-80;${H}" dur="4.5s" repeatCount="indefinite"/></rect>
<rect width="${W}" height="${H}" rx="16" fill="url(#lines)"/>
${corners(16, 16, W - 32, H - 32)}
</svg>`;
}

function orbit() {
  const W = 1000, H = 520, cx = 500, cy = 270;
  const rings = [
    { rx: 150, ry: 54, dur: 18, items: ["PHP", "Symfony", "MySQL", "Twig"], color: C.cyan },
    { rx: 270, ry: 100, dur: 28, items: ["API Platform", "PostgreSQL", "RabbitMQ", "Messenger", "Doctrine"], color: C.blue },
    { rx: 410, ry: 150, dur: 40, items: ["Webhooks", "KYC", "Docker", "Vue 3", "Flutter", "TypeScript", "GitHub Actions"], color: C.muted },
  ];
  let svg = "";
  rings.forEach((ring, r) => {
    const path = `M${cx - ring.rx} ${cy}a${ring.rx} ${ring.ry} 0 1 0 ${ring.rx * 2} 0a${ring.rx} ${ring.ry} 0 1 0 ${-ring.rx * 2} 0`;
    svg += `<path id="ring${r}" d="${path}" fill="none" stroke="${C.line}" stroke-width="1" stroke-dasharray="${r === 2 ? "2 6" : "none"}"/>`;
    ring.items.forEach((label, i) => {
      const begin = (-(ring.dur / ring.items.length) * i).toFixed(2);
      svg += `<g><circle r="4" fill="${ring.color}"/><text x="10" y="4" font-family="${MONO}" font-size="${r === 0 ? 14 : 13}" fill="${r === 2 ? C.muted : C.text}">${label}</text><animateMotion dur="${ring.dur}s" begin="${begin}s" repeatCount="indefinite"><mpath href="#ring${r}"/></animateMotion></g>`;
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Tech stack: PHP, Symfony, MySQL, Twig, API Platform, PostgreSQL, RabbitMQ, Messenger, Doctrine, webhooks, KYC, Docker, Vue 3, Flutter, TypeScript, GitHub Actions">
<defs><radialGradient id="core" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.blue}" stop-opacity=".9"/><stop offset=".35" stop-color="${C.blue}" stop-opacity=".25"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" rx="16" fill="${C.bg}"/>
<text x="40" y="44" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.muted}">SYS://STACK · ORBITAL VIEW</text>
<text x="${W - 40}" y="44" text-anchor="end" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.muted}">INNER RING · DAILY DRIVERS</text>
<circle cx="${cx}" cy="${cy}" r="120" fill="url(#core)"><animate attributeName="r" values="110;128;110" dur="4s" repeatCount="indefinite"/></circle>
<circle cx="${cx}" cy="${cy}" r="9" fill="${C.text}"/>
<text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family="${MONO}" font-size="12" letter-spacing="3" fill="${C.cyan}">BACKEND</text>
${svg}
${corners(16, 16, W - 32, H - 32)}
</svg>`;
}

function ticker() {
  const W = 1000, H = 90;
  const message = "OPEN TO FULL-TIME ROLES · FRANCE · LUXEMBOURG · REMOTE · AMINE@BNCD.DEV · ";
  const run = message.repeat(4);
  const width = Math.round(message.length * 11.2);
  let wave = "M0 76";
  for (let x = 0; x <= W; x += 10) wave += ` L${x} ${(76 + Math.sin(x / 38) * 5 * Math.sin(x / 210)).toFixed(1)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Open to full-time roles in France, Luxembourg and remote. amine@bncd.dev">
<defs><clipPath id="c"><rect x="0" y="0" width="${W}" height="${H}" rx="12"/></clipPath></defs>
<g clip-path="url(#c)">
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<path d="${wave}" fill="none" stroke="${C.blue}" stroke-width="1.5" opacity=".35"><animateTransform attributeName="transform" type="translate" values="0 0;-200 0" dur="6s" repeatCount="indefinite"/></path>
<text y="51" font-family="${MONO}" font-size="17" fill="${C.cyan}" textLength="${width * 4}" lengthAdjust="spacing" xml:space="preserve">${run}<animateTransform attributeName="transform" type="translate" values="0 0;${-width} 0" dur="22s" repeatCount="indefinite"/></text>
</g>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12" fill="none" stroke="${C.line}"/>
</svg>`;
}

function ops() {
  const W = 1000;
  const rows = [
    { id: "OP-01", name: "Fund platform", detail: "subscriptions · asset transactions · KYC · documents", status: "PRODUCTION", color: C.ok },
    { id: "OP-02", name: "PassTheScent", detail: "peer-to-peer marketplace · Symfony · agentic workflow", status: "IN DEVELOPMENT", color: C.cyan },
    { id: "OP-03", name: "MuscleMind V2", detail: "web + mobile · offline-first · idempotent sync", status: "IN DEVELOPMENT", color: C.cyan },
    { id: "OP-04", name: "SyndicateSync", detail: "syndicated loans · multi-tenant · row locks", status: "PROOF OF CONCEPT", color: C.warn },
  ];
  const H = 110 + rows.length * 54;
  const body = rows.map((row, i) => {
    const y = 96 + i * 54;
    return `<g>
<rect x="40" y="${y - 30}" width="${W - 80}" height="44" rx="6" fill="${C.panel}" stroke="${C.line}"/>
<circle cx="64" cy="${y - 8}" r="5" fill="${row.color}"><animate attributeName="opacity" values="1;.25;1" dur="${(1.6 + i * 0.35).toFixed(2)}s" repeatCount="indefinite"/></circle>
<text x="84" y="${y - 3}" font-family="${MONO}" font-size="12" fill="${C.muted}" letter-spacing="1">${row.id}</text>
<text x="150" y="${y - 3}" font-family="${SANS}" font-size="16" font-weight="600" fill="${C.text}">${row.name}</text>
<text x="310" y="${y - 3}" font-family="${MONO}" font-size="12.5" fill="${C.muted}">${row.detail}</text>
<text x="${W - 60}" y="${y - 3}" text-anchor="end" font-family="${MONO}" font-size="12" letter-spacing="1.5" fill="${row.color}">${row.status}</text>
</g>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Current operations: fund platform in production, PassTheScent and MuscleMind V2 in development, SyndicateSync proof of concept">
<rect width="${W}" height="${H}" rx="16" fill="${C.bg}"/>
<text x="40" y="44" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.muted}">SYS://ACTIVE_OPERATIONS</text>
<text x="${W - 40}" y="44" text-anchor="end" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.muted}">CLIENT NAMES REDACTED</text>
${body}
${corners(16, 16, W - 32, H - 32)}
</svg>`;
}

fs.writeFileSync(`${out}header.svg`, header());
fs.writeFileSync(`${out}ops.svg`, ops());
fs.writeFileSync(`${out}stack-orbit.svg`, orbit());
fs.writeFileSync(`${out}footer-ticker.svg`, ticker());
console.log("ok");
