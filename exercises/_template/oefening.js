/**
 * TEMPLATE — Kopieer dit bestand om een nieuwe oefening te maken.
 *
 * Stappen:
 * 1. Kopieer naar de juiste map (bv. exercises/groep3-4/optellen-tot-100.js)
 * 2. Vul alle velden in
 * 3. Registreer in curriculum.js
 *
 * Zie js/exercise-contract.js voor documentatie van elk veld.
 */

export default {

  // ── Identiteit (uit curriculum.json) ──
  id:       "PO-XXX-00",
  titel:    "Naam van de oefening",
  domein:   "Domein",
  tier:     "PO-1",
  groep:    [],

  // ── Uitleg ──
  uitleg: {
    intro: "<p>Introductietekst hier.</p>",
    stappen: [
      { tekst: "Stap 1...", media: null, mediaType: null },
      { tekst: "Stap 2...", media: null, mediaType: null },
    ],
    ankersituatie: "",
    kernvraag: "",
  },

  // ── Oefenvragen (vaste lijst) ──
  vragen: [
    {
      type: "invul",          // "invul" | "meerkeuze" | "sleep" | "teken"
      vraag: "",
      antwoord: null,
      opties: null,
      hint: "",
      niveau: 1,
    },
  ],

  // ── Generator (optioneel, verwijder als niet nodig) ──
  generate(niveau) {
    return null;
  },

  // ── Toets ──
  toets: [
    { type: "invul", vraag: "", antwoord: null, opties: null, hint: null, niveau: 2 },
  ],

  toetsConfig: {
    aantalVragen: 5,
    minimumScore: 0.8,
    tijdlimiet: null,
  },

  // ── AI Feedback ──
  aiFeedback: {
    enabled: false,
    systeemprompt: "",
    maxTokens: 150,
  },

  // ── Meta ──
  versie: 1,
  auteur: "Tobias & Claude",
  laatstBijgewerkt: "",
};
