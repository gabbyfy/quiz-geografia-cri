// La casa del quiz di Cri: l'esamone vivo, la partita, le modalità, gli argomenti col record. Il gioco è il motore vero di Esamone.
import { el, annuncia } from "./js/ui.js";
import { gioca, risultato, livelloDi } from "./js/gioco.js";
import { corretta } from "./js/risposte.js";
import { S } from "./js/gioco/suoni.js";
import { preparaMolle, anima, MENO } from "./js/gioco/molle.js";
import { volto } from "./js/gioco/volto.js";
import { QUIZ } from "./quiz.js";

const CHIAVE = "esamone-cri-popolazione";
const stato = (() => { try { return { sbagliate: [], record: {}, partite: 0, ...JSON.parse(localStorage.getItem(CHIAVE) || "{}") }; } catch { return { sbagliate: [], record: {}, partite: 0 }; } })();
const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch {} };

const mescola = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// come il server (src/schema.js · mescolaOpzioni): la giusta non sta mai sempre al primo posto
function mescolaOpzioni(d) {
  d = structuredClone(d);
  if (d.tipo !== "scelta" && d.tipo !== "completa") return d;
  const ordine = mescola(d.opzioni.map((t, k) => ({ t, k })));
  d.opzioni = ordine.map(o => o.t); d.giusta = ordine.findIndex(o => o.k === d.giusta);
  if (Array.isArray(d.giuste)) d.giuste = d.giuste.map(g => ordine.findIndex(o => o.k === g));
  return d;
}
const quizCon = (domande, titolo = QUIZ.titolo) => ({ ...QUIZ, titolo, domande: domande.map(mescolaOpzioni) });

// la partita: 15 domande da tutti gli argomenti, a giro, senza due tipi uguali di fila quando si può
function partita(n = 15) {
  // metà almeno «da toccare» (ordina, abbina, tocca il punto, cursore): per ogni argomento si alternano, a partire da una da toccare
  const tocca = d => ["ordina", "abbina", "punto", "cursore"].includes(d.tipo);
  const perArg = mescola(QUIZ.argomenti).map(a => { const t = mescola(QUIZ.domande.filter(d => d.argomento === a && tocca(d))), o = mescola(QUIZ.domande.filter(d => d.argomento === a && !tocca(d))), l = [];
    while (t.length || o.length) { if (t.length) l.push(t.shift()); if (o.length) l.push(o.shift()); } return l; });
  const presi = []; let k = 0;
  while (presi.length < n && perArg.some(l => l.length)) { const l = perArg[k++ % perArg.length]; if (l.length) presi.push(l.shift()); }
  // si alternano: una da toccare, una da rispondere, e così via (la prima si tocca: si capisce subito che è un gioco)
  const t = mescola(presi.filter(tocca)), o = mescola(presi.filter(d => !tocca(d))), out = [];
  while (t.length || o.length) { if (t.length) out.push(t.shift()); if (o.length) out.push(o.shift()); }
  return out;
}

const radice = document.getElementById("gioco"), casa = document.getElementById("casa");
let giro = null, facciaOra = null;
addEventListener("pointermove", e => facciaOra?.isConnected && facciaOra.guarda(e.clientX, e.clientY), { passive: true });

function avvia({ domande, titolo, modo = "misto", sbagliate = [], chiave }) {
  const quiz = quizCon(domande, titolo);
  giro = { domande, titolo, chiave };
  document.body.style.overflow = "hidden"; casa.inert = true;
  let ferma = null;
  const esci = () => { ferma?.(); radice.replaceChildren(); document.body.style.overflow = ""; casa.inert = false; disegnaCasa(); };
  ferma = gioca(radice, quiz, {
    modo, sbagliate, senzaEntrata: false, nota: "Dagli appunti di Cri · Popolazione mondiale",
    onEsci: esci,
    onCambiaModo: m => avvia({ domande: m === "ripasso" ? QUIZ.domande : domande, titolo, modo: m, sbagliate: stato.sbagliate, chiave }),
    onFine: ({ risposte, sapute, locale, modo: m }) => {
      const giocate = quiz.domande.filter(d => d.id in risposte || d.id in sapute);
      const male = giocate.filter(d => (d.id in sapute ? !sapute[d.id] : corretta(d, risposte[d.id]) !== true)).map(d => d.id);
      const bene = giocate.map(d => d.id).filter(id => !male.includes(id));
      stato.sbagliate = [...new Set(stato.sbagliate.filter(id => !bene.includes(id)).concat(male))];
      const pct = Math.round(100 * locale.giuste / Math.max(1, locale.totale));
      for (const a of locale.argomenti) { const p = Math.round(100 * a.giuste / a.totale); stato.record[a.nome] = Math.max(stato.record[a.nome] || 0, p); }
      if (m !== "flashcard") stato.migliore = Math.max(stato.migliore || 0, pct);
      stato.partite++; salva();
      const esito = { pct, giuste: locale.giuste, totale: locale.totale, livelli: QUIZ.livelli, livello: livelloDi(pct, QUIZ.livelli), sbagliate: male,
        argomenti: locale.argomenti.map(a => ({ ...a, pct: Math.round(100 * a.giuste / a.totale) })).sort((a, b) => a.pct - b.pct) };
      risultato(radice, esito, { titolo, materia: "Geografia · " + (titolo || "Popolazione mondiale"), maxCombo: locale.maxCombo,
        onRipassa: () => avvia({ domande: QUIZ.domande.filter(d => male.includes(d.id)), titolo: "Ripasso", chiave: "ripasso" }),
        onRifai: () => avvia(chiave === "partita" ? { domande: partita(), titolo, chiave } : { domande, titolo, modo: m, chiave }),
        onEsci: esci });
      const fuori = radice.querySelector('.azioni [data-azione="esci"]'); if (fuori) fuori.textContent = "Torna all'inizio";
      radice.querySelector('.azioni [data-azione="salva"]')?.remove();   // nella pagina condivisa i download sono bloccati
    }
  });
}

// ---------- la casa ----------
const conta = (tipo) => QUIZ.domande.filter(d => d.tipo === tipo).length;
const ICONE = {
  vf: '<path d="M5 12.5l4 4 9-10"/>', scelta: '<rect x="4" y="4" width="16" height="4" rx="2"/><rect x="4" y="10" width="16" height="4" rx="2"/><rect x="4" y="16" width="16" height="4" rx="2"/>',
  completa: '<path d="M4 15h5M15 15h5"/><rect x="9.5" y="11" width="5" height="7" rx="1.5"/>', flashcard: '<rect x="3" y="6" width="14" height="12" rx="2.5"/><path d="M7 3.5h11.5A2.5 2.5 0 0 1 21 6v10"/>',
  sessanta: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/>', tutto: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18"/>',
  ripasso: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>'
};
const icona = k => { const sp = el("span", { class: "modo-icona", "aria-hidden": "true" }); sp.innerHTML = `<svg viewBox="0 0 24 24">${ICONE[k]}</svg>`; return sp; };

function disegnaCasa() {
  const faccia = volto({ classe: "casa-volto", etichetta: "L'esamone ti aspetta" });
  const migliore = stato.migliore != null ? (stato.migliore >= 95 ? "30 e lode" : `${Math.round(stato.migliore * 30 / 100)}/30`) : null;
  const nSbagliate = stato.sbagliate.length;
  const modi = [
    ["vf", "Vero o falso", `${conta("vf")} domande`, () => avvia({ domande: QUIZ.domande, titolo: "Vero o falso", modo: "vf", chiave: "vf" })],
    ["scelta", "Scelta multipla", `${conta("scelta")} domande`, () => avvia({ domande: QUIZ.domande, titolo: "Scelta multipla", modo: "scelta", chiave: "scelta" })],
    ["completa", "Completa la frase", `${conta("completa")} frasi`, () => avvia({ domande: QUIZ.domande, titolo: "Completa", modo: "completa", chiave: "completa" })],
    ["flashcard", "Flashcard", "gira e ripeti", () => avvia({ domande: mescola(QUIZ.domande).slice(0, 20), titolo: "Flashcard", modo: "flashcard", chiave: "flashcard" })],
    ["sessanta", "60 secondi", "più che puoi", () => avvia({ domande: QUIZ.domande.filter(d => ["vf", "scelta"].includes(d.tipo)), titolo: "60 secondi", modo: "sessanta", chiave: "sessanta" })],
    ["tutto", "Tutto il capitolo", `${QUIZ.domande.length} domande`, () => avvia({ domande: QUIZ.domande, titolo: "Tutto il capitolo", chiave: "tutto" })]
  ];
  const parte = el("button", { class: "btn grande-via", type: "button", onclick: () => { S.tocco?.(); avvia({ domande: partita(), titolo: "Popolazione mondiale", chiave: "partita" }); } },
    el("span", {}, "Batti l'esamone"), el("small", {}, "15 domande · tutti gli argomenti"));
  const vista = el("div", { class: "casa-dentro" },
    el("header", { class: "casa-testa" },
      el("img", { class: "casa-logo", src: "./marchio/logo-negativo.svg", alt: "esamone", width: 132, height: 30 }),
      migliore ? el("span", { class: "casa-record", title: "Il tuo voto migliore" }, "Record ", el("b", {}, migliore)) : el("span", { class: "casa-record" }, "Geografia")),
    el("section", { class: "casa-eroe" },
      el("div", { class: "casa-alone", "aria-hidden": "true" }),
      el("div", { class: "casa-boss" }, faccia),
      el("p", { class: "casa-sopra" }, "Dagli appunti di Cri"),
      el("h1", { class: "casa-titolo" }, "Popolazione ", el("span", { class: "ev" }, "mondiale")),
      el("p", { class: "casa-sotto" }, `${QUIZ.domande.length} domande · ${QUIZ.argomenti.length} argomenti · 7 tipi di gioco`),
      parte),
    nSbagliate ? el("button", { class: "casa-ripasso", type: "button", onclick: () => avvia({ domande: QUIZ.domande.filter(d => stato.sbagliate.includes(d.id)), titolo: "Ripasso", chiave: "ripasso" }) },
      icona("ripasso"), el("span", {}, el("b", {}, `Ripassa le ${nSbagliate === 1 ? "1 sbagliata" : nSbagliate + " sbagliate"}`), el("small", {}, "Tornano finché non le sai")), el("i", { "aria-hidden": "true" }, "→")) : null,
    el("h2", { class: "casa-h2" }, "Come vuoi giocare?"),
    el("div", { class: "casa-modi" }, ...modi.map(([k, nome, sotto, via]) => el("button", { class: "modo-carta", type: "button", "data-modo": k, onclick: via }, icona(k), el("b", {}, nome), el("small", {}, sotto)))),
    el("h2", { class: "casa-h2" }, "Per argomento"),
    el("div", { class: "casa-argomenti" }, ...QUIZ.argomenti.map((a, i) => {
      const n = QUIZ.domande.filter(d => d.argomento === a).length, r = stato.record[a];
      return el("button", { class: "arg-riga", type: "button", onclick: () => avvia({ domande: QUIZ.domande.filter(d => d.argomento === a), titolo: a, chiave: "arg-" + i }) },
        el("span", { class: "arg-num" }, String(i + 1)),
        el("span", { class: "arg-testo" }, el("b", {}, a), el("small", {}, r != null ? `${n} domande · record ${r}%` : `${n} domande`),
          el("span", { class: "arg-barra", "aria-hidden": "true" }, el("i", { style: `--w:${(r || 0) / 100}`, class: r === 100 ? "pieno" : "" }))),
        el("i", { class: "arg-freccia", "aria-hidden": "true" }, "→"));
    })),
    el("p", { class: "casa-piede" }, "Fatto con il gioco di Esamone dalle 7 foto degli appunti. Se trovi un errore, dillo a Gabriele."));
  casa.replaceChildren(vista);
  // l'esamone ti guarda, respira, e ogni tanto sbatte le palpebre
  facciaOra = faccia;
  faccia.addEventListener("click", () => { faccia.fa("ride", 900); S.tocco?.(); });
  if (!MENO()) {
    preparaMolle();
    [...vista.querySelectorAll(".casa-boss, .casa-sopra, .casa-titolo, .casa-sotto, .grande-via, .casa-ripasso, .casa-h2, .modo-carta, .arg-riga")].forEach((n, k) =>
      anima(n, [{ transform: "translateY(22px) scale(.97)", opacity: 0 }, { transform: "none", opacity: 1 }], { molla: "viva", ritardo: 60 + k * 45, riempi: "backwards" }));
    setTimeout(() => vista.querySelectorAll(".arg-barra i").forEach(i => i.classList.add("vai")), 500);
  } else vista.querySelectorAll(".arg-barra i").forEach(i => i.classList.add("vai"));
  annuncia("Popolazione mondiale. Batti l'esamone.");
}
disegnaCasa();
