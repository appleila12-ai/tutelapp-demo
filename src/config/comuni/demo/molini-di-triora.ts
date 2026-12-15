import { creaSchedaSanremese } from "./_ats-sanremese";

// Recapiti verificati sul sito istituzionale indicato nella scheda, il 15 dicembre 2026.
// Gli orari sono nel calendario 2026 allegato all’avviso comunale.
export const moliniDiTriora = creaSchedaSanremese({
  slug: "molini-di-triora",
  nome: "Comune di Molini di Triora",
  nomeBreve: "Molini di Triora",
  ente: "Sportello di segretariato sociale",
  responsabile: "Per informazioni sullo sportello, contatta l’URP del Comune",
  indirizzo: "Piazza Roma 1, Molini di Triora",
  telefono: "0184 94014",
  email: "info@comunedimoliniditriora.eu",
  pec: "comune.moliniditriora.im@legalmail.it",
  orari: "Il calendario comunale del 2026 arriva al 10 dicembre. Chiama il Comune per conoscere il prossimo appuntamento.",
  sitoWeb: "https://comune.moliniditriora.im.it/Dettaglionews?IDNews=378024",
  dimostrativo: true,
});
