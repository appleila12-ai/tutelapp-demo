import { creaSchedaSanremese } from "./_ats-sanremese";

// Dal 1° gennaio 2026 la gestione dei servizi sociali fa capo all’ATS 2 Sanremese.
// Fonti verificate il 15 dicembre 2026: Comune di Taggia, Settore Ambito Sociale di
// Sanremo e URP (https://comune.sanremo.im.it/it/unita_organizzative/protocollo-archivi-e-flussi-documentali-e-urp).
export const taggia = creaSchedaSanremese(
  {
    slug: "taggia",
    nome: "Comune di Taggia",
    nomeBreve: "Taggia",
    ente: "Settore Ambito Sociale di Sanremo",
    responsabile: "Comune capofila · telefono dell’Ambito Sociale, email dell’URP di Sanremo",
    indirizzo: "Corso Garibaldi 30, Sanremo",
    telefono: "0184 529010",
    email: "urp@comunedisanremo.it",
    pec: "comune.sanremo@legalmail.it",
    orari: "Chiama l’Ambito 2 Sanremese e chiedi qual è lo sportello per chi abita a Taggia.",
    sitoWeb: "https://www.comune.sanremo.im.it/it/unita_organizzative/ambito-sociale",
    dimostrativo: true,
  },
  {
    icon: "business-outline",
    title: "Ufficio Servizi Comunali di Taggia",
    subtitle:
      "Per le pratiche amministrative del Comune, come bonus elettrico e abbattimento delle barriere architettoniche. Via San Francesco 441 · 0184 476222 · su appuntamento.",
    action: { type: "web", value: "https://comune.taggia.im.it/Uffici?IDUfficio=29198" },
  },
);
