/*! piplup.js — cliente de la Piplup API. Funciona en cualquier página. */
(function (g) {
  const s = document.currentScript;
  const BASE = (s && s.src ? s.src.replace(/\/[^/]*$/, "") : "") + "/api/v1";
  let cache;
  const j = async p => (await fetch(BASE + p)).json();
  const all = async () => (cache ||= (await j("/all.json")).piplups);
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  g.Piplup = {
    base: BASE,
    all,
    random: async (f = {}) => {            // {mood:"cute", tag:"shiny"}
      let l = await all();
      if (f.mood) l = l.filter(p => p.mood === f.mood);
      if (f.tag) l = l.filter(p => p.tags.includes(f.tag));
      return rnd(l.length ? l : await all());
    },
    get: id => j(`/piplup/${id}.json`),
    mood: async m => (await j(`/mood/${m}.json`)).piplups,
    tag: async t => (await j(`/tag/${t}.json`)).piplups,
    daily: () => j("/daily.json"),
    fact: async () => rnd((await j("/facts.json")).facts),
    greeting: async () => rnd((await j("/greetings.json")).greetings),
    info: () => j("/info.json"),
    evolution: () => j("/evolution.json"),
    img: async (el, f) => { const p = await g.Piplup.random(f); el.src = p.image; el.alt = p.caption; return p; }
  };
  // <piplup-card mood="cute" tag="shiny" refresh="10"></piplup-card>
  customElements.define("piplup-card", class extends HTMLElement {
    async connectedCallback() {
      this.attachShadow({ mode: "open" });
      const draw = async () => {
        const p = await g.Piplup.random({ mood: this.getAttribute("mood"), tag: this.getAttribute("tag") });
        this.shadowRoot.innerHTML = `<style>figure{margin:0;text-align:center;font-family:system-ui;padding:16px;border-radius:20px;background:#e8f3fc;max-width:260px}img{max-width:100%;height:200px;object-fit:contain}figcaption{color:#234;margin-top:8px;font-size:14px}</style><figure><img src="${p.image}" alt="${p.caption}"><figcaption>${p.caption}</figcaption></figure>`;
      };
      await draw();
      const sec = +this.getAttribute("refresh");
      if (sec) setInterval(draw, sec * 1000);
    }
  });
})(window);
