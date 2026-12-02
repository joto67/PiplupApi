// Genera la API estática en docs/api/v1. Uso: node scripts/build.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const read = f => JSON.parse(fs.readFileSync(path.join(root, "data", f), "utf8"));
const out = path.join(root, "docs", "api", "v1");
const write = (rel, data) => {
  const p = path.join(out, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, typeof data === "string" ? data : JSON.stringify(data, null, 2));
};
const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
const seedPick = (arr, seed) => {
  let h = 2166136261;
  for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return arr[Math.abs(h) % arr.length];
};
const now = new Date();
const day = now.toISOString().slice(0, 10);
const hour = now.toISOString().slice(0, 13);

fs.rmSync(out, { recursive: true, force: true });
const piplups = read("piplups.json"), facts = read("facts.json"), greetings = read("greetings.json");

write("all.json", { count: piplups.length, piplups });
write("random.json", { generated_for: hour + ":00Z", note: "Cambia cada hora. Para azar real por visita usa piplup.js", piplup: seedPick(piplups, hour) });
write("daily.json", { date: day, piplup: seedPick(piplups, day), fact: seedPick(facts, day), greeting: seedPick(greetings, day) });
piplups.forEach(p => write(`piplup/${p.id}.json`, p));

const group = key => {
  const m = {};
  piplups.forEach(p => (Array.isArray(p[key]) ? p[key] : [p[key]]).forEach(v => (m[v] ||= []).push(p)));
  return m;
};
const moods = group("mood"), tags = group("tags");
Object.entries(moods).forEach(([k, v]) => write(`mood/${slug(k)}.json`, { mood: k, count: v.length, piplups: v }));
Object.entries(tags).forEach(([k, v]) => write(`tag/${slug(k)}.json`, { tag: k, count: v.length, piplups: v }));
write("moods.json", Object.fromEntries(Object.entries(moods).map(([k, v]) => [k, v.length])));
write("tags.json", Object.fromEntries(Object.entries(tags).map(([k, v]) => [k, v.length])));

write("facts.json", { count: facts.length, facts });
write("fact-of-the-hour.json", { fact: seedPick(facts, hour) });
write("greetings.json", { greetings });
write("greeting-of-the-hour.json", seedPick(greetings, hour));

write("info.json", {
  name: "Piplup", dex: 393, category: "Pokémon Pingüino", type: ["Water"], generation: 4,
  height_m: 0.4, weight_kg: 5.2, abilities: ["Torrent", "Defiant (oculta)"],
  base_stats: { hp: 53, attack: 51, defense: 53, sp_attack: 61, sp_defense: 56, speed: 40 }
});
write("evolution.json", { chain: [
  { dex: 393, name: "Piplup", level: null },
  { dex: 394, name: "Prinplup", level: 16 },
  { dex: 395, name: "Empoleon", level: 36 }]});
write("colors.json", { normal: ["#3F72C9", "#9CC4EE", "#FFFFFF", "#F5C84A"], shiny: ["#6FB7E9", "#C9E4F7", "#FFFFFF", "#F5C84A"] });
write("piplup.txt", "  .--.\n ( o> )  pip-pip!\n //\\_/\\\\\n \\_/ \\_/\\\n   ^^ ^^\n");
write("index.json", {
  name: "Piplup API", updated: now.toISOString(), count: piplups.length,
  endpoints: ["all.json","random.json","daily.json","piplup/{id}.json","mood/{mood}.json","tag/{tag}.json","moods.json","tags.json","facts.json","fact-of-the-hour.json","greetings.json","greeting-of-the-hour.json","info.json","evolution.json","colors.json","piplup.txt"].map(e => "/api/v1/" + e)
});
console.log(`OK: ${piplups.length} piplups -> docs/api/v1`);
