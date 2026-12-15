import { creaSchedaSanremese } from "./_ats-sanremese";

// Recapiti verificati sul sito istituzionale indicato nella scheda, il 15 dicembre 2026.
export const ospedaletti = creaSchedaSanremese({
  slug: "ospedaletti",
  nome: "Comune di Ospedaletti",
  nomeBreve: "Ospedaletti",
  ente: "Sportello di segretariato sociale",
  responsabile: "Ufficio Servizi Sociali al secondo piano · recapiti del Comune",
  indirizzo: "Via XX Settembre 34, Ospedaletti",
  telefono: "0184 68221",
  email: "comune@comune.ospedaletti.im.it",
  pec: "comune@pec.comune.ospedaletti.im.it",
  orari: "Calendario 2026: lunedì 15:00–17:00, martedì 9:00–13:00. Chiama per confermare.",
  sitoWeb: "https://www.comune.ospedaletti.im.it/novita/sportello-di-segretariato-sociale/",
  dimostrativo: true,
});
