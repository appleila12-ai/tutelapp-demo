import type { ComuneConfig, PuntoSupporto } from "../types";

// Perimetro dell’ATS, verificato il 15 dicembre 2026:
// https://comune.ceriana.im.it/it-it/novita/avvisi/2026/sociale/avviso-per-formazione-di-un-elenco-di-aventi-diritto-all-assegnazione-di-contributi-economici-mensili-rivolto-ai-cittadini-dell-ambito-territoriale-398095-1-d651c8d2ca47e9500423bc8f9bc702b2
const AMBITO = "Ambito Territoriale Sociale 2 Sanremese";
const SITO_AMBITO = "https://www.comune.sanremo.im.it/it/unita_organizzative/ambito-sociale";
const DISTRETTO = "https://www.asl1.liguria.it/territorio/distretti-sanitari/distretto-sanitario-sanremese.html";

const capofila: PuntoSupporto = {
  icon: "people-outline",
  title: "Servizi sociali dell’Ambito 2 Sanremese",
  subtitle:
    "Comune capofila di Sanremo · corso Garibaldi 30 · 0184 529010. Chiedi qual è lo sportello di riferimento per il tuo Comune e come prendere appuntamento.",
  action: { type: "web", value: SITO_AMBITO },
};

const pua: PuntoSupporto = {
  icon: "medkit-outline",
  title: "Punto Unico di Accesso (PUA) di Sanremo",
  subtitle:
    "Per orientarti tra i servizi sociosanitari. Casa della Comunità, Palasalute, via San Francesco 96. Consulta gli orari prima di andare.",
  action: {
    type: "web",
    value: "https://www.asl1.liguria.it/servizi-dalla-a-alla-z/1498-punto-unico-accesso.html",
  },
};

type SchedaSanremese = Pick<
  ComuneConfig,
  "slug" | "nome" | "nomeBreve" | "ente" | "responsabile" | "indirizzo" | "telefono" |
    "email" | "pec" | "sitoWeb"
> & { dimostrativo: true; orari?: string };

export function creaSchedaSanremese(
  scheda: SchedaSanremese,
  puntoComunale?: PuntoSupporto,
): ComuneConfig {
  const contattoLocale: PuntoSupporto = {
    icon: "people-outline",
    title: scheda.ente,
    subtitle: `${scheda.responsabile} · ${scheda.indirizzo} · ${scheda.telefono}`,
    action: { type: "web", value: scheda.sitoWeb },
  };

  const puntiSupporto = scheda.sitoWeb === SITO_AMBITO ? [capofila] : [contattoLocale, capofila];
  if (puntoComunale) puntiSupporto.push(puntoComunale);

  return {
    ...scheda,
    orari: scheda.orari ?? "Chiama il Comune per conoscere orari e modalità dello sportello sociale.",
    tipo: "comune",
    delEnte: `del ${scheda.nome}`,
    soggetto: "Il Comune",
    provincia: "IM",
    regione: "Liguria",
    ambitoSociale: AMBITO,
    logo: null,
    theme: {
      warm: "#E0A96D",
      warmSoft: "#F8EAD9",
      warmDark: "#7A4E1E",
      cream: "#F8F4EE",
    },
    puntiSupporto: [...puntiSupporto, pua],
    trasporto:
      "Per il trasporto sociale chiama l’Ambito 2 Sanremese (0184 529010). Indica il tuo Comune e chiedi quali servizi sono disponibili, come richiederli e se ci sono costi.",
    esenzioneTicket: { label: "Distretto sanitario sanremese · Anagrafe sanitaria", url: DISTRETTO },
    daVerificare: true,
  };
}
