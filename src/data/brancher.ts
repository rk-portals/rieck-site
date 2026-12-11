// Branchesider: /ai-til/<slug>/
// Alle eksempler er tænkte eksempler, ikke kundecases. Det står på hver side.

export interface Eksempel {
  titel: string;
  idag: string;
  medAI: string;
  tid: string;
}

export interface Branche {
  slug: string;
  navn: string; // bruges i ticker, menu og footer
  h1: string;
  lead: string;
  smerte: string; // kort indledning til eksemplerne
  eksempler: Eksempel[];
  faq: { q: string; a: string }[];
  metaTitle: string;
  metaDesc: string;
  hook: string; // én genkendelig smerte i du-form, bruges på branchekort
  gruppe: 'haandvaerk' | 'produktion' | 'handel' | 'raadgivning' | 'restauration';
  soeg?: string; // ekstra søgeord, fx 'snedker byggefirma'
}

export const brancher: Branche[] = [
  {
    slug: 'toemrer',
    navn: 'Tømrer',
    h1: 'Kan du som tømrer bruge AI?',
    lead: 'Du er tømrer, ikke kontorassistent. Alligevel ryger aftenerne på tilbud, timesedler og mails. Det er dér, AI kan tage over, så du kan holde fri eller tage en opgave mere.',
    smerte: 'Sådan ser det typisk ud i et tømrerfirma med 5-20 mand. Kender du bare én af dem, er der timer at hente.',
    eksempler: [
      { titel: 'Tilbuddet ligger stadig i bilen', idag: 'Du så opgaven tirsdag. Det er fredag, og kunden har ringet til en anden.', medAI: 'Fotos og en talebesked fra bilen bliver til et udkast med jeres egne priser samme dag.', tid: 'Typisk 2-4 t om ugen' },
      { titel: 'Fredag går med timesedler', idag: 'Sedler, sms\'er og "det skriver jeg lige senere". Nogen taster det hele ind.', medAI: 'Svendene indtaler dagen på et minut. Timerne lander på den rigtige sag.', tid: 'Typisk 1-3 t om ugen' },
      { titel: 'Materialelisten laves i hånden', idag: 'Du regner spær, plader og skruer ud på bagsiden af en kuvert.', medAI: 'Ud fra mål og fotos får du en liste, der er klar til at sende til tømmerhandlen.', tid: 'Typisk 1-2 t om ugen' },
      { titel: 'Kunden spørger: hvornår kommer I?', idag: 'Du svarer på det samme i telefonen tre gange om dagen, mens du står på stigen.', medAI: 'Faste spørgsmål får et udkast til svar, du godkender med ét tryk.', tid: 'Typisk 1-2 t om ugen' },
    ],
    faq: [
      { q: 'Skal mine svende lære noget nyt?', a: 'Så lidt som muligt. Hvis de kan sende en talebesked, kan de bruge det meste af det, der står her. Analysen finder det, der passer til jeres hverdag.' },
      { q: 'Virker det med vores sagsstyring?', a: 'Det finder vi ud af i analysen. Ofte kan AI arbejde sammen med det system, I allerede har, så I ikke skal skifte.' },
    ],
    metaTitle: 'AI til tømrere i Kalundborg | Rieck',
    metaDesc: 'Kan du som tømrer bruge AI? Tilbud samme dag, timesedler uden fredagsbøvl. Lokal AI-analyse i Kalundborg til fast pris.',
    hook: "Skriver du stadig tilbud om aftenen?",
    gruppe: 'haandvaerk',
    soeg: 'snedker byggefirma entreprenør håndværker',
  },
  {
    slug: 'murer',
    navn: 'Murer',
    h1: 'Kan du som murer bruge AI?',
    lead: 'Murerarbejde kan ikke laves af en computer. Men tilbuddene, dokumentationen og bøvlet med kunder og leverandører kan. Det er de timer, du kan få tilbage.',
    smerte: 'Sådan ser det typisk ud hos en murermester med en lille håndfuld folk.',
    eksempler: [
      { titel: 'Tilbud skrives om aftenen', idag: 'Opmåling om dagen, tilbud ved køkkenbordet. Kunden venter en uge.', medAI: 'Mål, fotos og et par ord i telefonen bliver til et færdigt udkast, du retter til.', tid: 'Typisk 2-3 t om ugen' },
      { titel: 'Dokumentation til forsikringen', idag: 'Fotos ligger spredt på tre telefoner. Rapporten skrives bagefter fra hukommelsen.', medAI: 'Fotos samles på sagen og bliver til en kort rapport med det, forsikringen beder om.', tid: 'Typisk 1-2 t pr. sag' },
      { titel: 'Ekstraarbejde bliver glemt', idag: 'Kunden beder om lidt ekstra. Det bliver aldrig skrevet ned og aldrig faktureret.', medAI: 'En talebesked på stedet bliver til en tillægsaftale, kunden kan godkende på mail.', tid: 'Penge, du ellers mister' },
      { titel: 'Leverandørmails fylder', idag: 'Priser, leveringstider og ordrebekræftelser skal tjekkes hver for sig.', medAI: 'Mails sorteres, og afvigelser i pris eller dato bliver fanget, før de koster.', tid: 'Typisk 1 t om ugen' },
    ],
    faq: [
      { q: 'Er vi ikke for små til det?', a: 'Nej. Jo færre I er, jo mere betyder hver time, du får tilbage. Analysen er bygget til firmaer fra 5 medarbejdere.' },
      { q: 'Hvad hvis vi ikke bruger computer ret meget?', a: 'Så starter vi med telefonen. Det meste af det her virker med fotos og talebeskeder.' },
    ],
    metaTitle: 'AI til murere i Kalundborg | Rieck',
    metaDesc: 'Kan du som murer bruge AI? Hurtigere tilbud, styr på ekstraarbejde og dokumentation. Lokal AI-analyse i Kalundborg.',
    hook: "Glemmer du at fakturere ekstraarbejdet?",
    gruppe: 'haandvaerk',
    soeg: 'murermester flisemurer håndværker byggefirma',
  },
  {
    slug: 'produktion',
    navn: 'Produktion',
    h1: 'Kan din produktion bruge AI?',
    lead: 'Maskinerne kører. Det er alt omkring dem, der æder timer: rapporter, ordrer, tegninger og den viden, der kun sidder i hovedet på én medarbejder.',
    smerte: 'Sådan ser det typisk ud i en produktionsvirksomhed med 20-100 ansatte.',
    eksempler: [
      { titel: 'Regnearket kun én forstår', idag: 'Tal samles i hånden fra tre systemer. Er hun syg, er der ingen rapport.', medAI: 'Rapporten samler sig selv og ligger klar mandag kl. 7.', tid: 'Typisk 3-6 t om måneden' },
      { titel: 'Ordrer kommer på mail', idag: 'Nogen taster ordrer fra PDF og mails ind i systemet. Fejl opdages først ved levering.', medAI: 'Ordrer læses automatisk og lægges klar til godkendelse med afvigelser markeret.', tid: 'Typisk 3-5 t om ugen' },
      { titel: 'Viden sidder i hovedet på få', idag: 'Når Per går på pension, forsvinder 30 års erfaring med maskine 4.', medAI: 'Instruktioner og erfaringer samles, så nye kan spørge og få et svar.', tid: 'Svært at sætte tal på' },
      { titel: 'Tilbud på specialopgaver', idag: 'Kalkulation af en ny emne tager en halv dag, fordi alt slås op forfra.', medAI: 'Tidligere sager og priser bruges som udgangspunkt for et første overslag.', tid: 'Typisk 2-4 t pr. tilbud' },
    ],
    faq: [
      { q: 'Skal vi skifte ERP-system?', a: 'Nej. Analysen tager udgangspunkt i det, I har. Det meste kan lægges oven på jeres nuværende systemer.' },
      { q: 'Hvem skal jeg tale med i virksomheden?', a: 'Jeg interviewer 4-6 medarbejdere fra både kontor og gulv. Det er dem, der ved, hvor timerne forsvinder.' },
    ],
    metaTitle: 'AI til produktionsvirksomheder i Kalundborg | Rieck',
    metaDesc: 'Kan din produktion bruge AI? Automatiske rapporter, ordrer uden indtastning, viden der ikke går tabt. Lokal AI-analyse.',
    hook: "Er der kun én, der forstår regnearket?",
    gruppe: 'produktion',
    soeg: 'fabrik industri smed metal værksted lager',
  },
  {
    slug: 'butik-og-webshop',
    navn: 'Butik og webshop',
    h1: 'Kan din butik bruge AI?',
    lead: 'Kunderne vil have svar med det samme, produkterne skal beskrives, og lageret skal passe. Meget af det kan AI tage sig af, så du får tid til at sælge.',
    smerte: 'Sådan ser det typisk ud i en butik eller webshop med 5-30 ansatte.',
    eksempler: [
      { titel: 'Produkttekster skrives én ad gangen', idag: 'Nye varer ligger uden ordentlig tekst i ugevis, fordi ingen har tid.', medAI: 'Tekster skrives ud fra leverandørens data i jeres egen tone, klar til at rette.', tid: 'Typisk 2-4 t om ugen' },
      { titel: 'Hvor er min pakke?', idag: 'Halvdelen af kundeservice er de samme fem spørgsmål.', medAI: 'Faste spørgsmål får et svar med det samme. De svære lander hos jer.', tid: 'Typisk 3-6 t om ugen' },
      { titel: 'Indkøb på mavefornemmelse', idag: 'Du bestiller ud fra hukommelsen og sidder med for meget af det forkerte.', medAI: 'Salgstal og sæson bliver til et forslag til næste bestilling.', tid: 'Penge bundet i lager' },
      { titel: 'Nyhedsbrevet bliver aldrig sendt', idag: 'Du ved, det virker. Men det tager en hel aften at lave.', medAI: 'Et udkast med ugens varer og tilbud er klar på et kvarter.', tid: 'Typisk 2 t om ugen' },
    ],
    faq: [
      { q: 'Kan det kobles på Shopify eller WooCommerce?', a: 'Ofte ja. Det ser vi på i analysen, så du ved, hvad der kan lade sig gøre, før du bruger penge på det.' },
      { q: 'Lyder svarene ikke som en robot?', a: 'Ikke hvis det sættes rigtigt op. Svarene skrives i jeres tone, og I bestemmer, hvad der sendes uden at blive tjekket.' },
    ],
    metaTitle: 'AI til butikker og webshops i Kalundborg | Rieck',
    metaDesc: 'Kan din butik bruge AI? Produkttekster, kundeservice og indkøb med færre timer. Lokal AI-analyse i Kalundborg.',
    hook: "Går dagen med \"hvor er min pakke?\"",
    gruppe: 'handel',
    soeg: 'detail webshop e-handel forretning shop',
  },
  {
    slug: 'revisor-og-raadgiver',
    navn: 'Revisor og rådgiver',
    h1: 'Kan du som rådgiver bruge AI?',
    lead: 'Du sælger timer og viden. Hver time, der går til referater, mails og opsamling, er en time, du ikke kan fakturere. Det er her, AI betaler sig hurtigst.',
    smerte: 'Sådan ser det typisk ud hos en revisor, advokat eller rådgiver med 5-30 ansatte.',
    eksempler: [
      { titel: 'Mødenoter om aftenen', idag: 'Kundemødet bliver til en halv time ved køkkenbordet med at skrive noter rent.', medAI: 'Referat og opgaveliste er klar, før du er tilbage ved bilen.', tid: 'Typisk 2 t om ugen' },
      { titel: 'Bilag og spørgsmål til kunden', idag: 'Du jagter de samme manglende bilag med de samme mails hvert kvartal.', medAI: 'Mangler findes automatisk, og kunden får en venlig påmindelse med en liste.', tid: 'Typisk 2-3 t om ugen' },
      { titel: 'Det samme notat skrives igen', idag: 'Du har skrevet om emnet ti gange før, men starter forfra hver gang.', medAI: 'Tidligere notater bruges som grundlag for et første udkast.', tid: 'Typisk 2-4 t om ugen' },
      { titel: 'Nye medarbejdere spørger om alt', idag: 'Seniorerne bruger timer på at forklare, hvordan I gør tingene.', medAI: 'Jeres procedurer samles, så nye kan slå op og få et svar.', tid: 'Typisk 1-3 t om ugen' },
    ],
    faq: [
      { q: 'Hvad med tavshedspligt og kundedata?', a: 'Det er det første, vi taler om. Analysen anbefaler kun løsninger, der passer til jeres krav, og interviewene handler om arbejdsgange, ikke om kunder.' },
      { q: 'Vi bruger allerede Copilot. Er der mere at hente?', a: 'Som regel. De fleste bruger kun en lille del af det, de har betalt for. Analysen viser, hvor resten ligger.' },
    ],
    metaTitle: 'AI til revisorer og rådgivere i Kalundborg | Rieck',
    metaDesc: 'Kan du som rådgiver bruge AI? Referater, bilag og notater på en brøkdel af tiden. Lokal AI-analyse i Kalundborg.',
    hook: "Skriver du mødenoter ved køkkenbordet?",
    gruppe: 'raadgivning',
    soeg: 'advokat konsulent bogholder rådgivning bogføring',
  },
  {
    slug: 'restaurant-og-cafe',
    navn: 'Restaurant og café',
    h1: 'Kan din restaurant bruge AI?',
    lead: 'Gæsterne mærker ikke AI. De mærker, at du har mere tid i salen. Vagtplan, bestillinger og anmeldelser kan klares på en brøkdel af tiden.',
    smerte: 'Sådan ser det typisk ud på en restaurant eller café med 5-40 ansatte.',
    eksempler: [
      { titel: 'Vagtplanen tager en hel aften', idag: 'Ønsker, sygdom og bytte i en Messenger-tråd. Planen laves om tre gange.', medAI: 'Et udkast laves ud fra bookinger, sidste års tal og personalets ønsker.', tid: 'Typisk 2-3 t om ugen' },
      { titel: 'Varebestilling på fornemmelse', idag: 'Du bestiller for meget fisk til en stille tirsdag og for lidt til lørdag.', medAI: 'Bookinger, vejr og sidste års salg bliver til et forslag til bestillingen.', tid: 'Mindre madspild' },
      { titel: 'Anmeldelser bliver ikke besvaret', idag: 'Du vil gerne svare, men det bliver aldrig til noget efter lukketid.', medAI: 'Et personligt udkast til svar er klar. Du godkender med ét tryk.', tid: 'Typisk 1 t om ugen' },
      { titel: 'Menukort og allergener', idag: 'Ny menu betyder nye tekster, ny allergenliste og opdatering tre steder.', medAI: 'Tekster og allergenoversigt laves ud fra opskrifterne og opdateres samlet.', tid: 'Typisk 2-3 t pr. menu' },
    ],
    faq: [
      { q: 'Jeg har ikke tid til et stort projekt. Går det?', a: 'Analysen kræver et par timer af dig og en samtale med 4-6 af dine folk. Resten klarer jeg.' },
      { q: 'Virker det med vores bookingsystem?', a: 'Det ser vi på i analysen. Mange bookingsystemer kan levere de tal, der skal bruges.' },
    ],
    metaTitle: 'AI til restauranter og caféer i Kalundborg | Rieck',
    metaDesc: 'Kan din restaurant bruge AI? Vagtplan, varebestilling og anmeldelser på kortere tid. Lokal AI-analyse i Kalundborg.',
    hook: "Tager vagtplanen en hel aften?",
    gruppe: 'restauration',
    soeg: 'café cafe kro hotel bager kantine bistro',
  },
];
