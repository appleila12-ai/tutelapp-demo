import { creaSchedaSanremese } from "./_ats-sanremese";

// Recapiti verificati sul sito istituzionale indicato nella scheda, il 15 dicembre 2026.
// Email URP: https://comune.sanremo.im.it/it/unita_organizzative/protocollo-archivi-e-flussi-documentali-e-urp
export const sanremo = creaSchedaSanremese({
  slug: "sanremo",
  nome: "Comune di Sanremo",
  nomeBreve: "Sanremo",
  ente: "Settore Ambito Sociale",
  responsabile: "Comune capofila · telefono dell’Ambito Sociale, email dell’URP",
  indirizzo: "Corso Garibaldi 30, Sanremo",
  telefono: "0184 529010",
  email: "urp@comunedisanremo.it",
  pec: "comune.sanremo@legalmail.it",
  orari: "Chiama il Settore Ambito Sociale per verificare orari e modalità di accesso.",
  sitoWeb: "https://www.comune.sanremo.im.it/it/unita_organizzative/ambito-sociale",
  dimostrativo: true,
});
