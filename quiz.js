// Il quiz di Cri · «Popolazione mondiale» (geografia), dalle 7 foto degli appunti mandate su WhatsApp il 29/11/2026.
// Stesso schema del regista di Esamone (src/schema.js). Ogni domanda porta la frase degli appunti che la prova (fonte).
const PIRAMIDI = `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<path class="linea" d="M8 186 H312" fill="none" stroke-width="2"/>
<rect class="riempi" x="13.0" y="168" width="94.1" height="15" rx="3"/>
<rect class="riempi" x="17.9" y="150" width="84.3" height="15" rx="3"/>
<rect class="riempi" x="22.8" y="132" width="74.5" height="15" rx="3"/>
<rect class="riempi" x="27.7" y="114" width="64.7" height="15" rx="3"/>
<rect class="riempi" x="32.6" y="96" width="54.9" height="15" rx="3"/>
<rect class="riempi" x="38.4" y="78" width="43.1" height="15" rx="3"/>
<rect class="riempi" x="44.3" y="60" width="31.4" height="15" rx="3"/>
<rect class="riempi" x="50.2" y="42" width="19.6" height="15" rx="3"/>
<rect class="riempi" x="55.1" y="24" width="9.8" height="15" rx="3"/>
<rect class="riempi" x="123.7" y="168" width="72.5" height="15" rx="3"/>
<rect class="riempi" x="122.8" y="150" width="74.5" height="15" rx="3"/>
<rect class="riempi" x="122.8" y="132" width="74.5" height="15" rx="3"/>
<rect class="riempi" x="123.2" y="114" width="73.5" height="15" rx="3"/>
<rect class="riempi" x="124.2" y="96" width="71.5" height="15" rx="3"/>
<rect class="riempi" x="126.7" y="78" width="66.6" height="15" rx="3"/>
<rect class="riempi" x="131.6" y="60" width="56.8" height="15" rx="3"/>
<rect class="riempi" x="139.4" y="42" width="41.2" height="15" rx="3"/>
<rect class="riempi" x="149.2" y="24" width="21.6" height="15" rx="3"/>
<rect class="riempi" x="238.4" y="168" width="43.1" height="15" rx="3"/>
<rect class="riempi" x="234.5" y="150" width="51.0" height="15" rx="3"/>
<rect class="riempi" x="230.6" y="132" width="58.8" height="15" rx="3"/>
<rect class="riempi" x="225.7" y="114" width="68.6" height="15" rx="3"/>
<rect class="riempi" x="220.8" y="96" width="78.4" height="15" rx="3"/>
<rect class="riempi" x="217.9" y="78" width="84.3" height="15" rx="3"/>
<rect class="riempi" x="219.8" y="60" width="80.4" height="15" rx="3"/>
<rect class="riempi" x="228.6" y="42" width="62.7" height="15" rx="3"/>
<rect class="riempi" x="243.3" y="24" width="33.3" height="15" rx="3"/>
<text class="scritta" x="55" y="205" font-size="14" font-weight="800">A</text>
<text class="scritta" x="155" y="205" font-size="14" font-weight="800">B</text>
<text class="scritta" x="255" y="205" font-size="14" font-weight="800">C</text>
</svg>`;
const CURVA = `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<path class="linea" d="M24 12 V186 H308" fill="none" stroke-width="2"/>
<path class="accento traccia" d="M30 176 C 90 176, 130 172, 150 166 C 190 154, 212 132, 230 108 C 252 78, 272 52, 292 38" fill="none" stroke-width="5" stroke-linecap="round"/>
<text class="scritta" x="30" y="204" font-size="12">passato</text>
<text class="scritta" x="268" y="204" font-size="12">oggi</text>
<text class="scritta" x="30" y="24" font-size="12">abitanti</text>
</svg>`;

const TORTA = `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<path class="riempi" d="M160 105 L160.0 13.0 A92 92 0 1 1 107.5 180.5 Z" stroke-width="3"/>
<path class="tenue" d="M160 105 L107.5 180.5 A92 92 0 0 1 68.5 95.5 Z" stroke-width="3" fill="none"/>
<path class="riempi" d="M160 105 L68.5 95.5 A92 92 0 0 1 105.8 30.7 Z" stroke-width="3"/>
<path class="tenue" d="M160 105 L105.8 30.7 A92 92 0 0 1 157.0 13.1 Z" stroke-width="3" fill="none"/>
<path class="riempi" d="M160 105 L157.0 13.1 A92 92 0 0 1 160.0 13.0 Z" stroke-width="3"/>
<path class="linea" d="M160 13 V105" fill="none" stroke-width="2"/>
</svg>`;

export const QUIZ = {
  titolo: "Popolazione mondiale",
  materia: "Geografia",
  famiglia: "atlante",
  mondo: "Un viaggio dalle tribù alle città globali: ogni giusta è un colpo all'esamone.",
  colori: { sfondo: "#FFFFFF", inchiostro: "#111113", accento: "#FFD400", secondo: "#111113" },
  livelli: ["Matricola", "Primo appello", "Laureando", "Quasi pronto", "30 e lode"],
  argomenti: ["Andamento demografico", "Studiare la popolazione", "Popoli in movimento", "Civiltà globale", "Lingue e religioni", "Città globali"],
  domande: [
    // ——— 1 · ANDAMENTO DEMOGRAFICO ———
    { id: 1, argomento: "Andamento demografico", tipo: "vf", testo: "Per migliaia di anni il numero di abitanti sulla Terra è rimasto più o meno stabile.", opzioni: ["Vero", "Falso"], giusta: 0,
      spiegazione: "Vero: nel I secolo d.C. eravamo tra i 200 e i 300 milioni, e per secoli si è rimasti lì. Nascevano in tanti, ma morivano anche in tanti.",
      fonte: "Per migliaia di anni, il numero di abitanti sulla Terra è rimasto stabile, aggirandosi tra i 200 e i 300 milioni nel I secolo d.C.", animazione: "traccia" },
    { id: 2, argomento: "Andamento demografico", tipo: "scelta", testo: "Nel «regime demografico antico» la popolazione restava costante perché…", opzioni: ["alta natalità e alta mortalità si bilanciavano", "nascevano pochissimi bambini", "le persone emigravano in altri continenti", "le guerre erano rarissime"], giusta: 0,
      spiegazione: "Tanti nati, ma anche tanti morti per epidemie, carestie e guerre: le due cose si pareggiavano e il numero non saliva.",
      fonte: "L'equilibrio demografico antico era mantenuto da un'alta natalità bilanciata da un'altrettanto alta mortalità, causata da epidemie, carestie e guerre.", animazione: "onda" },
    { id: 3, argomento: "Andamento demografico", tipo: "punto", testo: "Ecco la crescita degli abitanti nella storia. Tocca il momento della svolta, quando la popolazione inizia a correre.", opzioni: ["I secolo d.C.", "1760", "1970", "Oggi"], giusta: 1,
      zone: [{ x: 50, y: 176 }, { x: 150, y: 166 }, { x: 230, y: 108 }, { x: 292, y: 38 }],
      spiegazione: "La svolta è il 1760, la Rivoluzione Industriale: scoperte scientifiche, igiene e cure mediche riducono la mortalità infantile e la curva si impenna.",
      fonte: "La svolta storica si è verificata con la Rivoluzione Industriale del 1760", animazione: "traccia", disegno: CURVA },
    { id: 4, argomento: "Andamento demografico", tipo: "abbina", testo: "Abbina ogni periodo a quello che è successo alla popolazione.", opzioni: ["I secolo d.C.", "Rivoluzione Industriale (1760)", "Metà del Novecento", "Oggi"], coppie: ["Tra 200 e 300 milioni di abitanti", "Scende la mortalità infantile", "Concimi e pesticidi: quasi 4 miliardi nel 1970", "Quasi 8 miliardi, ma la crescita rallenta"], giusta: 0,
      spiegazione: "Prima stabili (200–300 milioni), poi la svolta del 1760 con igiene e cure, poi più cibo grazie a concimi e pesticidi, oggi quasi 8 miliardi con la crescita che frena.",
      fonte: "A metà del Novecento, l'introduzione di concimi chimici e pesticidi ha aumentato enormemente la produzione di cibo", animazione: "rimbalzo" },
    { id: 5, argomento: "Andamento demografico", tipo: "completa", testo: "La Rivoluzione Industriale ha ridotto la mortalità ___ grazie a scoperte scientifiche, una migliore igiene e le cure ___.", opzioni: ["infantile", "mediche", "agricole", "adulta", "militari"], giusta: 0, giuste: [0, 1],
      spiegazione: "Meno bambini morivano: è questo che ha fatto partire la crescita rapida. Le cause: scienza, igiene e cure mediche.",
      fonte: "le scoperte scientifiche, una migliore igiene e le cure mediche hanno ridotto la mortalità infantile", animazione: "cresce" },
    { id: 6, argomento: "Andamento demografico", tipo: "cursore", testo: "Nel 1970, dopo concimi e pesticidi, quanti miliardi di persone c'erano quasi sulla Terra?", opzioni: [], giusta: 0,
      cursore: { min: 0, max: 10, passo: 0.5, giusta: 4, tolleranza: 0, unita: "miliardi", etichetta: "Miliardi di abitanti nel 1970" },
      spiegazione: "Quasi 4 miliardi nel 1970. Oggi siamo quasi 8: il doppio in circa 50 anni.",
      fonte: "portando la popolazione a quasi 4 miliardi nel 1970", animazione: "cresce" },
    { id: 7, argomento: "Andamento demografico", tipo: "vf", testo: "Secondo gli appunti, la popolazione mondiale continuerà a crescere senza fermarsi e supererà i 15 miliardi.", opzioni: ["Vero", "Falso"], giusta: 1,
      spiegazione: "Falso: la crescita sta rallentando per il calo delle nascite e si prevede che si stabilizzi sotto i 10 miliardi.",
      fonte: "la crescita sta rallentando per via del calo delle nascite e si prevede che si stabilizzerà sotto i 10 miliardi", animazione: "scivola" },
    { id: 8, argomento: "Andamento demografico", tipo: "scelta", testo: "Qual è oggi il continente più popoloso?", opzioni: ["Asia", "Africa", "America", "Europa"], giusta: 0,
      spiegazione: "L'Asia, con circa 4 miliardi e mezzo di abitanti: più di metà del mondo. Poi Africa, America, Europa e Oceania.",
      fonte: "Oggi il pianeta conta quasi 8 miliardi di abitanti (con l'Asia come continente più popoloso)", animazione: "orbita" },
    { id: 9, argomento: "Andamento demografico", tipo: "ordina", testo: "Metti in ordine la storia della popolazione mondiale, dalla più antica a oggi.", opzioni: ["Popolazione stabile: 200–300 milioni", "Rivoluzione Industriale (1760)", "Concimi chimici e pesticidi", "Quasi 4 miliardi (1970)", "Quasi 8 miliardi"], giusta: 0,
      spiegazione: "Prima secoli di stabilità, poi la svolta del 1760, poi a metà Novecento più cibo con concimi e pesticidi, 4 miliardi nel 1970 e quasi 8 oggi.",
      fonte: "A metà del Novecento, l'introduzione di concimi chimici e pesticidi ha aumentato enormemente la produzione di cibo nei Paesi in via di sviluppo", animazione: "rimbalzo" },
    { id: 10, argomento: "Andamento demografico", tipo: "scelta", testo: "Cos'è la «transizione demografica»?", opzioni: ["Il cambiamento dopo la Rivoluzione Industriale: natalità alta e mortalità in forte calo", "Il passaggio dalla campagna alla città", "Lo spostamento di popoli da un continente all'altro", "Il periodo prima del 1760 con popolazione costante"], giusta: 0,
      spiegazione: "Con la Rivoluzione Industriale si continua a nascere tanto, ma si muore molto meno: per questo gli abitanti aumentano in fretta. Attenta: «popolazione costante prima del 1760» è il regime antico.",
      fonte: "Il cambiamento innescato dalla Rivoluzione Industriale, caratterizzato dalla combinazione di alti tassi di natalità e da una drastica riduzione della mortalità", animazione: "traccia" },

    // ——— 2 · STUDIARE LA POPOLAZIONE ———
    { id: 11, argomento: "Studiare la popolazione", tipo: "abbina", testo: "Abbina ogni indicatore a cosa misura.", opzioni: ["Tasso di natalità", "Tasso di fecondità", "Densità di popolazione", "Densità fisiologica"], coppie: ["Nati in un anno ogni 1000 abitanti", "Nati in un anno ogni 1000 donne tra 15 e 50 anni", "Abitanti per chilometro quadrato", "Popolazione confrontata solo con la terra coltivata"], giusta: 0,
      spiegazione: "Natalità: su tutti gli abitanti. Fecondità: solo sulle donne in età feconda. Densità: abitanti per km². Densità fisiologica: solo sulla superficie coltivata.",
      fonte: "L'indicatore che confronta la popolazione totale di un Paese esclusivamente con la sua superficie coltivata, e non con quella totale.", animazione: "rimbalzo" },
    { id: 12, argomento: "Studiare la popolazione", tipo: "cursore", testo: "Livello di sostituzione delle generazioni: quanti figli per donna servono perché la popolazione resti stabile?", opzioni: [], giusta: 0,
      cursore: { min: 0, max: 5, passo: 0.1, giusta: 2.1, tolleranza: 0, unita: "figli", etichetta: "Figli per donna" },
      spiegazione: "2,1 figli per donna (cioè 21 nati ogni 1000 donne). Sotto questa soglia la popolazione tende a diminuire.",
      fonte: "La soglia precisa di fecondità pari a 2,1 (ossia 2,1 figli per donna, o 21 nati ogni 1000 donne).", animazione: "pulsa" },
    { id: 13, argomento: "Studiare la popolazione", tipo: "scelta", testo: "Quale Paese ha oggi il tasso di natalità più alto?", opzioni: ["Niger", "Principato di Monaco", "Giappone", "Corea del Sud"], giusta: 0,
      spiegazione: "Il Niger ha il più alto. Il Principato di Monaco ha il più basso.",
      fonte: "Il Niger ha attualmente il tasso più alto, il Principato di Monaco il più basso", animazione: "pulsa" },
    { id: 14, argomento: "Studiare la popolazione", tipo: "vf", testo: "Gli abitanti della Terra sono distribuiti in modo uniforme: più o meno ogni zona ha le stesse persone.", opzioni: ["Vero", "Falso"], giusta: 1,
      spiegazione: "Falso: la distribuzione è disomogenea. Quasi il 70% degli abitanti vive su meno del 10% delle terre emerse.",
      fonte: "La distribuzione umana sulla Terra è disomogenea: quasi il 70% degli abitanti vive su meno del 10% delle terre emerse.", animazione: "onda" },
    { id: 15, argomento: "Studiare la popolazione", tipo: "completa", testo: "Quasi il ___ degli abitanti vive su meno del ___ delle terre emerse.", opzioni: ["70%", "10%", "50%", "30%", "90%"], giusta: 0, giuste: [0, 1],
      spiegazione: "70% delle persone su meno del 10% della terra: ecco perché si dice che la distribuzione è disomogenea.",
      fonte: "quasi il 70% degli abitanti vive su meno del 10% delle terre emerse", animazione: "cresce" },
    { id: 16, argomento: "Studiare la popolazione", tipo: "scelta", testo: "Quale di queste NON è tra le zone più abitate del pianeta?", opzioni: ["I deserti dell'interno", "Le coste", "Le pianure attraversate dai fiumi", "Le zone a clima monsonico"], giusta: 0,
      spiegazione: "Le aree più abitate sono quelle urbane, le coste, le pianure con i fiumi (per l'acqua) e le zone a clima temperato e monsonico. I deserti no.",
      fonte: "Le aree più abitate sono quelle urbane, le coste e le pianure attraversate dai fiumi (per via della disponibilità d'acqua)", animazione: "orbita" },
    { id: 17, argomento: "Studiare la popolazione", tipo: "punto", testo: "Tre piramidi delle età. Tocca quella di una popolazione in declino, come il Giappone.", opzioni: ["A", "B", "C"], giusta: 2,
      zone: [{ x: 60, y: 104 }, { x: 160, y: 104 }, { x: 260, y: 104 }],
      spiegazione: "La C: è stretta in basso (pochi bambini) e larga in alto (tanti anziani). La A, larga alla base, è una popolazione in rapida crescita come la Nigeria; la B, quasi dritta, è stabile o in lento calo come la Cina.",
      fonte: "La forma geometrica del grafico rivela l'andamento demografico del territorio analizzato", animazione: "pulsa", disegno: PIRAMIDI },
    { id: 18, argomento: "Studiare la popolazione", tipo: "abbina", testo: "Abbina ogni Paese alla forma della sua piramide delle età.", opzioni: ["Nigeria", "Cina", "Giappone"], coppie: ["Popolazione in rapida crescita", "Popolazione in lento calo o stabile", "Popolazione in declino"], giusta: 0,
      spiegazione: "Nigeria: tanti giovani, cresce in fretta. Cina: lento calo o stabile. Giappone: pochi giovani, in declino.",
      fonte: "può indicare una popolazione in rapida crescita, in lento calo o stabile, oppure in netto declino", animazione: "rimbalzo" },
    { id: 19, argomento: "Studiare la popolazione", tipo: "vf", testo: "La piramide delle età divide la popolazione per fasce d'età (di solito di 5 anni) e per genere.", opzioni: ["Vero", "Falso"], giusta: 0,
      spiegazione: "Vero: fasce di 5 anni, maschi da una parte e femmine dall'altra. Dà un'immagine immediata di com'è fatta una popolazione.",
      fonte: "Un grafico che descrive la distribuzione di una popolazione dividendola per fasce d'età (solitamente di 5 anni) e per genere (maschi e femmine).", animazione: "flip" },
    { id: 20, argomento: "Studiare la popolazione", tipo: "scelta", testo: "Un Paese ha una densità fisiologica molto alta. Cosa vuol dire?", opzioni: ["Che la popolazione pesa molto sulle risorse agricole", "Che ha moltissimi abitanti per km² di territorio totale", "Che nascono molti bambini", "Che quasi tutti vivono in città"], giusta: 0,
      spiegazione: "La densità fisiologica confronta gli abitanti solo con la terra coltivata: più è alta, più forte è la «pressione» sulle risorse agricole. Trappola: la densità normale usa il territorio totale.",
      fonte: "più il dato è alto, maggiore è la \"pressione\" che quella popolazione esercita sulle risorse agricole del territorio", animazione: "traccia" },
    { id: 21, argomento: "Studiare la popolazione", tipo: "vf", testo: "Una «generazione» indica le persone nate in un arco di circa 18 anni.", opzioni: ["Vero", "Falso"], giusta: 0,
      spiegazione: "Vero: circa 18 anni. Per esempio baby boomers, generazione X, millennials, generazione Z e Alfa.",
      fonte: "Il termine utilizzato per indicare il numero di persone nate in un arco temporale di circa 18 anni.", animazione: "scivola" },

    // ——— 3 · POPOLI IN MOVIMENTO ———
    { id: 22, argomento: "Popoli in movimento", tipo: "vf", testo: "L'Oceania è il continente che riceve più migranti di tutti.", opzioni: ["Vero", "Falso"], giusta: 1,
      spiegazione: "Falso: è quello che ne riceve meno, anche perché è lontana. Le mete principali sono Europa, Nord America, Nord Africa e Asia occidentale.",
      fonte: "mentre l'Oceania è il continente che riceve il flusso minore, in parte a causa della sua lontananza geografica", animazione: "scivola" },
    { id: 23, argomento: "Popoli in movimento", tipo: "abbina", testo: "Abbina ogni tipo di migrante al suo motivo.", opzioni: ["Migranti economici", "Rifugiati e profughi", "Migranti climatici", "Lavoratori specializzati"], coppie: ["Cercano lavoro e una vita dignitosa", "Scappano da guerre o persecuzioni", "Lasciano la terra per calamità naturali", "Cercano migliori prospettive di carriera o studio"], giusta: 0,
      spiegazione: "Sono i quattro profili degli appunti: lavoro, fuga da guerre, calamità naturali, carriera e studio.",
      fonte: "I motivi per migrare sono diversi e delineano vari profili", animazione: "rimbalzo" },
    { id: 24, argomento: "Popoli in movimento", tipo: "scelta", testo: "Qual è la differenza tra rifugiati e profughi?", opzioni: ["I rifugiati hanno ottenuto l'asilo, i profughi l'hanno chiesto ma non l'hanno ottenuto", "I profughi fuggono dalle guerre, i rifugiati cercano lavoro", "I rifugiati restano nel loro Paese, i profughi vanno all'estero", "Non c'è nessuna differenza"], giusta: 0,
      spiegazione: "Scappano per gli stessi motivi drammatici. Ma i rifugiati hanno ottenuto asilo e protezione; i profughi l'hanno chiesto senza riuscire a ottenerlo.",
      fonte: "Persone in fuga per le stesse ragioni drammatiche dei rifugiati, ma che, pur avendone fatto richiesta, non sono riuscite a ottenere il riconoscimento", animazione: "flip" },
    { id: 25, argomento: "Popoli in movimento", tipo: "cursore", testo: "In che anno è stata firmata la Convenzione di Ginevra che tutela i rifugiati?", opzioni: [], giusta: 0,
      cursore: { min: 1900, max: 2000, passo: 1, giusta: 1951, tolleranza: 0, unita: "", etichetta: "Anno" },
      spiegazione: "Nel 1951. Solo la condizione di rifugiato è riconosciuta e tutelata dalla comunità internazionale; gli altri migranti seguono le leggi del Paese in cui arrivano.",
      fonte: "Solo la condizione di rifugiato è formalmente riconosciuta e tutelata dalla comunità internazionale tramite la Convenzione di Ginevra del 1951", animazione: "pulsa" },
    { id: 26, argomento: "Popoli in movimento", tipo: "scelta", testo: "Quale di questi Paesi è il primo per numero di migranti internazionali partiti?", opzioni: ["India", "Italia", "Australia", "Canada"], giusta: 0,
      spiegazione: "L'India, poi Messico, Russia, Cina e Siria.",
      fonte: "I principali Paesi di origine dei migranti internazionali includono India, Messico, Russia, Cina e Siria.", animazione: "orbita" },
    { id: 27, argomento: "Popoli in movimento", tipo: "completa", testo: "Le ___ sono le somme di denaro che gli emigranti guadagnano all'estero e mandano alle famiglie nei Paesi di ___.", opzioni: ["rimesse", "origine", "tasse", "arrivo", "pensioni"], giusta: 0, giuste: [0, 1],
      spiegazione: "Le rimesse: è il vantaggio per i Paesi di partenza, che ricevono il denaro mandato a casa dagli emigrati.",
      fonte: "Le somme di denaro che gli emigranti guadagnano all'estero e inviano alle proprie famiglie nei Paesi di origine.", animazione: "cresce" },
    { id: 28, argomento: "Popoli in movimento", tipo: "vf", testo: "Nei Paesi di partenza, di solito restano soprattutto bambini, anziani e donne, perché i primi a partire sono gli uomini adulti.", opzioni: ["Vero", "Falso"], giusta: 0,
      spiegazione: "Vero: partono prima i maschi adulti, e alle donne resta tutta la gestione della famiglia.",
      fonte: "poiché solitamente partono prima i maschi adulti, nei luoghi d'origine la popolazione rimane composta in maggioranza da bambini, anziani e donne", animazione: "onda" },
    { id: 29, argomento: "Popoli in movimento", tipo: "scelta", testo: "Perché molti Paesi con poche nascite hanno bisogno di manodopera immigrata?", opzioni: ["Perché la popolazione invecchia e diminuisce e manca chi lavora", "Perché hanno troppi giovani disoccupati", "Perché la Convenzione di Ginevra lo obbliga", "Perché le rimesse arrivano a loro"], giusta: 0,
      spiegazione: "Senza ricambio generazionale la popolazione invecchia e cala: servono lavoratori per sostenere la produzione, e le loro tasse aiutano pensioni e assistenza.",
      fonte: "la popolazione invecchia e diminuisce, creando un forte bisogno di manodopera immigrata per sostenere i livelli produttivi", animazione: "traccia" },
    { id: 30, argomento: "Popoli in movimento", tipo: "scelta", testo: "Chi è Nadia Murad?", opzioni: ["Un'attivista yazida, Nobel per la pace, rapita e venduta come schiava dallo Stato Islamico", "Un'avvocata iraniana costretta all'esilio a Londra", "La sociologa che ha inventato il termine «città globale»", "Una storica israeliana che si oppone a Huntington"], giusta: 0,
      spiegazione: "Nadia Murad è yazida, Nobel per la pace, simbolo contro le violenze sulle donne nei conflitti. Trappola: l'avvocata iraniana in esilio è Shirin Ebadi (anche lei Nobel per la pace).",
      fonte: "Attivista yazida e Premio Nobel per la pace, scampata dopo essere stata rapita e venduta come schiava dallo Stato Islamico", animazione: "flip" },

    // ——— 4 · CIVILTÀ GLOBALE ———
    { id: 31, argomento: "Civiltà globale", tipo: "abbina", testo: "Abbina ogni studioso alla sua idea.", opzioni: ["Samuel P. Huntington", "Yuval Noah Harari", "Saskia Sassen"], coppie: ["Scontro inevitabile tra civiltà", "Evoluzione culturale: i popoli cambiano", "Ha inventato il termine «città globale»"], giusta: 0,
      spiegazione: "Huntington: civiltà opposte destinate allo scontro. Harari: le differenze sono culturali e cambiano. Sassen: sociologa delle città globali (anni Novanta).",
      fonte: "la teoria dello \"Scontro di civiltà\" di Samuel P. Huntington e la tesi basata sull'evoluzione culturale di Yuval Noah Harari", animazione: "rimbalzo" },
    { id: 32, argomento: "Civiltà globale", tipo: "vf", testo: "Secondo Harari, le differenze tra i gruppi umani sono scritte nei geni e non cambiano.", opzioni: ["Vero", "Falso"], giusta: 1,
      spiegazione: "Falso, è il contrario: per Harari le differenze non sono genetiche ma dipendono solo dalla cultura, che cambia nel giro di pochi secoli.",
      fonte: "le differenze tra i gruppi umani non sono genetiche, ma dipendono unicamente dalla cultura, che muta costantemente nel giro di pochi secoli", animazione: "scivola" },
    { id: 33, argomento: "Civiltà globale", tipo: "scelta", testo: "Quale prova porta Huntington per lo «scontro di civiltà»?", opzioni: ["Esportare democrazia e valori occidentali ha creato rifiuto", "Le lingue del mondo derivano dall'indoeuropeo", "La civiltà occidentale ha avuto le Crociate", "Le città globali creano disuguaglianza"], giusta: 0,
      spiegazione: "Per Huntington i tentativi di esportare la democrazia hanno generato rifiuto. Trappola: le Crociate sono l'esempio di Harari, per dire che anche l'Occidente è cambiato.",
      fonte: "evidenzia come i tentativi di esportare la democrazia e i valori occidentali abbiano generato reazioni di rifiuto", animazione: "traccia" },
    { id: 34, argomento: "Civiltà globale", tipo: "completa", testo: "Per Harari la ___ è l'elemento in continua trasformazione che modella le società; i ___ invece restano uguali per centinaia di migliaia di anni.", opzioni: ["cultura", "geni", "lingua", "religione", "confini"], giusta: 0, giuste: [0, 1],
      spiegazione: "La cultura cambia sempre; i geni no. È per questo che, secondo Harari, i popoli non sono chiusi in identità eterne.",
      fonte: "è l'elemento in continua trasformazione che modella le società umane, differenziandosi dai geni", animazione: "cresce" },
    { id: 35, argomento: "Civiltà globale", tipo: "scelta", testo: "Verso dove si muove la storia umana, secondo gli appunti?", opzioni: ["Verso l'integrazione in un'unica civiltà globale", "Verso la divisione in tribù", "Verso la fine delle migrazioni", "Verso un'unica lingua e un'unica religione"], giusta: 0,
      spiegazione: "Un tempo divisa in tribù, oggi l'umanità è un'unica civiltà globale e interdipendente, con sfide comuni come il clima e i computer.",
      fonte: "La storia umana si muove verso l'integrazione", animazione: "orbita" },

    // ——— 5 · LINGUE E RELIGIONI ———
    { id: 36, argomento: "Lingue e religioni", tipo: "scelta", testo: "Qual è la lingua con il maggior numero di parlanti?", opzioni: ["Cinese", "Inglese", "Spagnolo", "Hindi"], giusta: 0,
      spiegazione: "Il cinese, seguito dallo spagnolo. Trappola: l'inglese è la più diffusa e la più usata in commercio, scienza e Internet, ma non ha più parlanti.",
      fonte: "il cinese è la lingua con il maggior numero di parlanti, seguito dallo spagnolo", animazione: "pulsa" },
    { id: 37, argomento: "Lingue e religioni", tipo: "vf", testo: "Italiano, inglese e francese derivano da un'antica radice comune chiamata indoeuropeo.", opzioni: ["Vero", "Falso"], giusta: 0,
      spiegazione: "Vero: fanno parte della stessa famiglia linguistica, cioè lingue con un'origine comune.",
      fonte: "l'italiano, l'inglese e il francese derivano tutte da un'antica radice comune chiamata indoeuropeo", animazione: "flip" },
    { id: 38, argomento: "Lingue e religioni", tipo: "abbina", testo: "Religioni del Libro: abbina ogni religione al suo testo sacro.", opzioni: ["Cristianesimo", "Islam", "Ebraismo"], coppie: ["Bibbia", "Corano", "Torah"], giusta: 0,
      spiegazione: "Si chiamano «religioni del Libro» perché tutte e tre si fondano su un testo sacro scritto.",
      fonte: "tutte e tre si fondano su un testo sacro scritto, che è rispettivamente la Bibbia, il Corano e la Torah", animazione: "rimbalzo" },
    { id: 39, argomento: "Lingue e religioni", tipo: "completa", testo: "Le lingue ___ (o veicolari) servono a comunicare tra popoli diversi: un tempo greco e latino, oggi l'___.", opzioni: ["franche", "inglese", "madri", "cinese", "spagnolo"], giusta: 0, giuste: [0, 1],
      spiegazione: "Lingue franche: conosciute ben oltre i confini dello Stato in cui sono nate. Prima greco e latino, oggi l'inglese.",
      fonte: "in passato erano greco e latino, oggi l'inglese", animazione: "cresce" },
    { id: 40, argomento: "Lingue e religioni", tipo: "scelta", testo: "Quali sono le due religioni più diffuse al mondo?", opzioni: ["Cristianesimo e islam", "Induismo e buddismo", "Islam ed ebraismo", "Buddismo e confucianesimo"], giusta: 0,
      spiegazione: "Cristianesimo (oltre 2 miliardi di fedeli) e islam (quasi 1 miliardo e mezzo).",
      fonte: "il cristianesimo (oltre 2 miliardi di fedeli) e l'islam (quasi 1 miliardo e mezzo) sono le religioni più diffuse del pianeta", animazione: "orbita" },
    { id: 41, argomento: "Lingue e religioni", tipo: "abbina", testo: "Abbina ogni religione o credenza al posto dove è più presente.", opzioni: ["Induismo", "Confucianesimo", "Fedi animiste"], coppie: ["India", "Cina", "Africa"], giusta: 0,
      spiegazione: "In Asia: induismo in India, buddismo e confucianesimo in Cina. In Africa tante fedi antiche, spesso animiste.",
      fonte: "In Africa vi è una vastissima varietà di fedi antiche (spesso animiste) e varianti locali.", animazione: "rimbalzo" },
    { id: 42, argomento: "Lingue e religioni", tipo: "vf", testo: "Le 8 lingue più diffuse sono parlate da circa metà della popolazione della Terra.", opzioni: ["Vero", "Falso"], giusta: 0,
      spiegazione: "Vero: esistono migliaia di lingue, ma solo 8 coprono circa metà delle persone.",
      fonte: "Nel mondo esistono migliaia di lingue, ma le 8 più diffuse sono parlate da circa metà della popolazione terrestre", animazione: "onda" },

    // ——— 6 · CITTÀ GLOBALI ———
    { id: 43, argomento: "Città globali", tipo: "cursore", testo: "Che percentuale della popolazione mondiale vive oggi in aree urbane?", opzioni: [], giusta: 0,
      cursore: { min: 0, max: 100, passo: 1, giusta: 53, tolleranza: 2, unita: "%", etichetta: "Popolazione in città" },
      spiegazione: "Circa il 53%: è il tasso di urbanizzazione, e continua a salire.",
      fonte: "La maggior parte della popolazione mondiale (circa il 53%) vive oggi in aree urbane", animazione: "cresce" },
    { id: 44, argomento: "Città globali", tipo: "scelta", testo: "Nel 1950 c'erano solo due metropoli con più di 10 milioni di abitanti. Quali?", opzioni: ["Tokyo e New York", "Londra e Parigi", "Shanghai e Mumbai", "Città del Messico e Lagos"], giusta: 0,
      spiegazione: "Tokyo e New York. Oggi le metropoli sono almeno 30.",
      fonte: "Se nel 1950 esistevano soltanto due metropoli con più di 10 milioni di abitanti (Tokyo e New York), oggi se ne contano almeno 30", animazione: "orbita" },
    { id: 45, argomento: "Città globali", tipo: "ordina", testo: "Metti in ordine come nasce una megalopoli.", opzioni: ["Più città crescono separate", "Si uniscono in una conurbazione", "Diverse conurbazioni si collegano", "Nasce la megalopoli"], giusta: 0,
      spiegazione: "Città separate → si fondono in una conurbazione → più conurbazioni si collegano → megalopoli, come quella del Tokaido in Giappone.",
      fonte: "Un territorio estesissimo creato dalla crescita continua e dal collegamento di diverse conurbazioni fra loro.", animazione: "rimbalzo" },
    { id: 46, argomento: "Città globali", tipo: "abbina", testo: "Abbina ogni parola chiave alla sua definizione.", opzioni: ["Metropoli", "Agglomerato urbano", "Conurbazione", "Megalopoli"], coppie: ["Città con più di 10 milioni di abitanti", "Metropoli che ingloba le città satelliti intorno", "Più città separate che diventano una sola area", "Più conurbazioni collegate tra loro"], giusta: 0,
      spiegazione: "Metropoli: oltre 10 milioni. Agglomerato: la metropoli si allarga e ingloba le città satelliti. Conurbazione: città separate che si uniscono. Megalopoli: conurbazioni collegate.",
      fonte: "L'insediamento che si forma quando una metropoli si espande sul territorio circostante inglobando cittadine e centri minori, chiamati città satelliti.", animazione: "rimbalzo" },
    { id: 47, argomento: "Città globali", tipo: "vf", testo: "Per essere una città globale conta soprattutto avere tantissimi abitanti.", opzioni: ["Vero", "Falso"], giusta: 1,
      spiegazione: "Falso: non conta quanti abitanti ha, ma quanti soldi muove. Borse valori, sedi delle multinazionali, decisioni che cambiano il mondo.",
      fonte: "Non conta quanti abitanti ha, ma quanti soldi muove", animazione: "scivola" },
    { id: 48, argomento: "Città globali", tipo: "scelta", testo: "Su quale concetto si fondano le città globali?", opzioni: ["Connessione", "Isolamento", "Agricoltura", "Autosufficienza"], giusta: 0,
      spiegazione: "Connessione: aeroporti internazionali (hub), trasporti rapidi, sedi delle multinazionali. New York è più collegata a Londra e Tokyo che alla sua campagna.",
      fonte: "Le città globali si fondano sul concetto di \"connessione\"", animazione: "orbita" },
    { id: 49, argomento: "Città globali", tipo: "scelta", testo: "Qual è il «lato oscuro» delle città globali, secondo Saskia Sassen?", opzioni: ["La disuguaglianza estrema", "Lo spopolamento", "La mancanza di aeroporti", "Il calo delle nascite"], giusta: 0,
      spiegazione: "Da una parte manager ultramiliardari, dall'altra lavoratori sottopagati e precari, spesso immigrati, che a stento pagano affitti stellari. E se la città si spegne, va in tilt l'economia di tutto il mondo.",
      fonte: "queste città sono il regno della disuguaglianza estrema", animazione: "onda" },
    { id: 50, argomento: "Città globali", tipo: "vf", testo: "Il termine «città globale» è stato inventato negli anni Novanta dalla sociologa Saskia Sassen.", opzioni: ["Vero", "Falso"], giusta: 0,
      spiegazione: "Vero: per spiegare che con la globalizzazione il potere non era più solo degli Stati, ma si concentrava in pochissime super-città.",
      fonte: "Il termine è stato inventato negli anni Novanta da una famosa sociologa, Saskia Sassen", animazione: "flip" },
    // ——— 29/11 sera: più domande da toccare ———
    { id: 51, argomento: "Studiare la popolazione", tipo: "ordina", testo: "Metti in ordine le generazioni, dalla più vecchia alla più giovane.", opzioni: ["Baby boomers", "Generazione X", "Millennials", "Generazione Z", "Generazione Alfa"], giusta: 0,
      spiegazione: "Baby boomers (1946–1962), generazione X, millennials, generazione Z, e infine la generazione Alfa (nati dal 2013). Ogni generazione copre circa 18 anni.",
      fonte: "Il termine utilizzato per indicare il numero di persone nate in un arco temporale di circa 18 anni.", fonte_tipo: "foto", animazione: "rimbalzo" },
    { id: 52, argomento: "Andamento demografico", tipo: "ordina", testo: "Metti in ordine i continenti, dal più popoloso al meno popoloso.", opzioni: ["Asia", "Africa", "America", "Europa", "Oceania"], giusta: 0,
      spiegazione: "Asia (4 miliardi e 536 milioni), Africa (1 miliardo e 291 milioni), America (1 miliardo e 12 milioni), Europa (723 milioni), Oceania (40 milioni).",
      fonte: "Oggi il pianeta conta quasi 8 miliardi di abitanti (con l'Asia come continente più popoloso)", fonte_tipo: "foto", animazione: "rimbalzo" },
    { id: 53, argomento: "Andamento demografico", tipo: "punto", testo: "La torta della popolazione mondiale di oggi. Tocca la fetta dell'Africa.", opzioni: ["Asia", "Africa", "America", "Europa"], giusta: 1,
      zone: [{"x": 209.6, "y": 120.6}, {"x": 105.5, "y": 130.0}, {"x": 108.0, "y": 75.1}, {"x": 140.5, "y": 48.3}],
      spiegazione: "L'Africa è la seconda fetta: 1 miliardo e 291 milioni. La metà grande è l'Asia; poi America (1 miliardo e 12 milioni) ed Europa (723 milioni). La fettina sottile è l'Oceania.",
      fonte: "Oggi il pianeta conta quasi 8 miliardi di abitanti (con l'Asia come continente più popoloso)", fonte_tipo: "foto", animazione: "pulsa", disegno: TORTA },
    { id: 54, argomento: "Andamento demografico", tipo: "punto", testo: "Di nuovo la curva degli abitanti. Tocca il momento in cui eravamo quasi 4 miliardi.", opzioni: ["I secolo d.C.", "1760", "1970", "Oggi"], giusta: 2,
      zone: [{ "x": 50, "y": 176 }, { "x": 150, "y": 166 }, { "x": 230, "y": 108 }, { "x": 292, "y": 38 }],
      spiegazione: "Il 1970: dopo concimi e pesticidi eravamo quasi 4 miliardi. Oggi, in cima, quasi 8.",
      fonte: "portando la popolazione a quasi 4 miliardi nel 1970", animazione: "traccia", disegno: CURVA },
    { id: 55, argomento: "Città globali", tipo: "cursore", testo: "Nel 1950 le metropoli con più di 10 milioni di abitanti erano 2. Quante sono oggi, almeno?", opzioni: [], giusta: 0,
      cursore: { min: 0, max: 60, passo: 1, giusta: 30, tolleranza: 0, unita: "", etichetta: "Metropoli oggi" },
      spiegazione: "Almeno 30. Nel 1950 erano solo Tokyo e New York.",
      fonte: "oggi se ne contano almeno 30 a livello globale", animazione: "cresce" },
    { id: 56, argomento: "Andamento demografico", tipo: "cursore", testo: "La crescita rallenta. Sotto quanti miliardi si prevede che la popolazione si stabilizzerà?", opzioni: [], giusta: 0,
      cursore: { min: 5, max: 20, passo: 1, giusta: 10, tolleranza: 0, unita: "miliardi", etichetta: "Miliardi di abitanti" },
      spiegazione: "Sotto i 10 miliardi, per via del calo delle nascite.",
      fonte: "si prevede che si stabilizzerà sotto i 10 miliardi", animazione: "cresce" },
    { id: 57, argomento: "Lingue e religioni", tipo: "abbina", testo: "Abbina ogni lingua al suo primato.", opzioni: ["Cinese", "Spagnolo", "Inglese", "Greco e latino"], coppie: ["La lingua con più parlanti", "Seconda per numero di parlanti", "La più usata in commercio, scienza e Internet", "Lingue franche del passato"], giusta: 0,
      spiegazione: "Cinese primo per parlanti, poi spagnolo. L'inglese è la più diffusa e la lingua franca di oggi; in passato lo erano greco e latino.",
      fonte: "L'inglese resta la lingua più diffusa e la più usata nel commercio, nella scienza e su Internet.", animazione: "rimbalzo" },
    { id: 58, argomento: "Popoli in movimento", tipo: "ordina", testo: "Metti in ordine la storia di un migrante economico.", opzioni: ["Parte per cercare lavoro all'estero", "Lavora nel Paese di arrivo e paga le tasse", "Manda soldi alla famiglia: le rimesse", "Il Paese di partenza ne beneficia"], giusta: 0,
      spiegazione: "Parte per lavoro, lavora e paga tasse dove arriva (vantaggio per quel Paese), manda le rimesse a casa (vantaggio per il Paese di partenza). L'economia guadagna da tutti e due i lati.",
      fonte: "I Paesi di partenza, invece, beneficiano del denaro inviato a casa dagli emigrati.", animazione: "rimbalzo" },
    { id: 59, argomento: "Città globali", tipo: "abbina", testo: "Come riconosci una città globale? Abbina ogni caratteristica a un esempio.", opzioni: ["Muove tanti soldi", "È iper-connessa", "Ospita i «cervelli»", "Detta le tendenze"], coppie: ["Borse valori e sedi delle multinazionali", "Aeroporti hub collegati alle altre città globali", "I migliori studi legali, banche e centri di ricerca", "Sfilate di moda, gallerie d'arte, grandi TV e giornali"], giusta: 0,
      spiegazione: "Le quattro caratteristiche dell'approfondimento su Saskia Sassen: soldi, connessione, cervelli, cultura e media.",
      fonte: "Ospita i \"cervelli\" e i servizi per ricchi", animazione: "rimbalzo" },
    { id: 60, argomento: "Lingue e religioni", tipo: "cursore", testo: "Il cristianesimo è la religione più diffusa. Quanti miliardi di fedeli ha, oltre?", opzioni: [], giusta: 0,
      cursore: { min: 0, max: 5, passo: 0.5, giusta: 2, tolleranza: 0, unita: "miliardi", etichetta: "Miliardi di fedeli" },
      spiegazione: "Oltre 2 miliardi. L'islam viene subito dopo, con quasi 1 miliardo e mezzo.",
      fonte: "il cristianesimo (oltre 2 miliardi di fedeli) e l'islam (quasi 1 miliardo e mezzo)", animazione: "cresce" }
  ]
};
