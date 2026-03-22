/**
 * REKENEN — Exercise Contract v1.0
 *
 * Elke oefening is een ES-module die dit object exporteert.
 * De engine importeert het en rendert automatisch uitleg → oefenen → toets.
 *
 * BELANGRIJK: dit contract is bevroren. Voeg geen velden toe zonder
 * het versienummer te verhogen en de engine aan te passen.
 */

// ─── VOORBEELD / TEMPLATE ───────────────────────────────────────

const ExerciseTemplate = {

  // ── Identiteit ──────────────────────────────────────────────
  id:       "PO-BEW-03",                     // Moet matchen met curriculum.json
  titel:    "Optellen en aftrekken tot 20",
  domein:   "Bewerkingen",
  tier:     "PO-2",
  groep:    [3],

  // ── Uitleg-fase ─────────────────────────────────────────────
  uitleg: {
    // Korte introductie-tekst (HTML toegestaan)
    intro: "<p>Optellen tot 20 leer je door slim te <strong>splitsen</strong>.</p>",

    // Stappen die de leerling doorloopt (schuifbaar)
    stappen: [
      {
        tekst: "Zet het grote getal op de getallenlijn.",
        // Optioneel: pad naar afbeelding, SVG of animatie
        media: null,              // bv. "assets/animations/getallenlijn-stap1.svg"
        mediaType: null,          // "image" | "svg" | "animation" | "video"
      },
      {
        tekst: "Spring eerst naar het dichtstbijzijnde tiental.",
        media: null,
        mediaType: null,
      }
    ],

    // Ankersituatie uit het curriculum (context voor de leerling)
    ankersituatie: "In de bibliotheek zijn 13 boeken uitgeleend. 6 worden teruggebracht. Hoeveel zijn er nog weg?",

    // Kernvraag die de leerling moet overdenken
    kernvraag: "Hoe reken je terug als je niet zomaar kunt aftellen?",
  },

  // ── Oefenvragen ─────────────────────────────────────────────
  // Twee opties: een vaste lijst OF een generator. Gebruik één van beide.

  // Optie A: vaste vragen
  vragen: [
    {
      type: "invul",              // "invul" | "meerkeuze" | "sleep" | "teken"
      vraag: "8 + 5 = ?",
      antwoord: 13,
      // Optioneel: keuzes voor meerkeuze
      opties: null,
      // Hint als de leerling het fout heeft (vóór AI-feedback)
      hint: "Splits de 5: eerst 2 erbij (dan heb je 10), dan nog 3.",
      // Moeilijkheidsgraad 1-3 (voor adaptieve volgorde)
      niveau: 1,
    },
    {
      type: "invul",
      vraag: "13 − 6 = ?",
      antwoord: 7,
      opties: null,
      hint: "Splits de 6: eerst 3 eraf (dan heb je 10), dan nog 3.",
      niveau: 2,
    },
  ],

  // Optie B: generator (retourneert een vraag-object in hetzelfde formaat)
  // Als `generate` bestaat, wordt het NAAST `vragen` gebruikt voor extra oefening.
  generate(niveau) {
    const a = Math.floor(Math.random() * 10) + 10;  // 10-19
    const b = Math.floor(Math.random() * 9) + 1;    // 1-9
    const isOptellen = Math.random() > 0.5;

    if (isOptellen) {
      return {
        type: "invul",
        vraag: `${a - b} + ${b} = ?`,
        antwoord: a,
        opties: null,
        hint: `Splits ${b} zodat je eerst op 10 uitkomt.`,
        niveau: niveau || 1,
      };
    } else {
      return {
        type: "invul",
        vraag: `${a} − ${b} = ?`,
        antwoord: a - b,
        opties: null,
        hint: `Splits ${b} zodat je eerst op 10 uitkomt.`,
        niveau: niveau || 1,
      };
    }
  },

  // ── Toets ───────────────────────────────────────────────────
  // Vaste set vragen die als eindtoets dient. Zelfde formaat als `vragen`.
  toets: [
    { type: "invul", vraag: "7 + 6 = ?",  antwoord: 13, opties: null, hint: null, niveau: 2 },
    { type: "invul", vraag: "15 − 8 = ?", antwoord: 7,  opties: null, hint: null, niveau: 2 },
    { type: "invul", vraag: "9 + 7 = ?",  antwoord: 16, opties: null, hint: null, niveau: 2 },
    { type: "invul", vraag: "14 − 6 = ?", antwoord: 8,  opties: null, hint: null, niveau: 2 },
    { type: "invul", vraag: "8 + 9 = ?",  antwoord: 17, opties: null, hint: null, niveau: 3 },
  ],

  // ── Toets-instellingen ──────────────────────────────────────
  toetsConfig: {
    aantalVragen: 5,              // Aantal vragen in de toets
    minimumScore: 0.8,            // 80% goed = voldoende
    tijdlimiet: null,             // Seconden, of null voor geen limiet
  },

  // ── AI Feedback Hook ────────────────────────────────────────
  // Wordt aangeroepen als de leerling een fout antwoord geeft.
  // Begint met voorgeprogrammeerde hints; AI wordt later ingeplugd.
  aiFeedback: {
    enabled: false,               // Zet op true zodra de proxy live is
    // Context die naar de AI wordt gestuurd (naast vraag + antwoord)
    systeemprompt: "Je bent een geduldige wiskundeleraar voor groep 3. Leg uit waarom het antwoord fout is en help de leerling stap voor stap, zonder het antwoord te geven.",
    maxTokens: 150,
  },

  // ── Metadata ────────────────────────────────────────────────
  versie: 1,
  auteur: "Tobias & Claude",
  laatstBijgewerkt: "2026-03-22",
};

export default ExerciseTemplate;
