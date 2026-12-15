// Branchesider: /ai-til/<slug>/
// Alle eksempler er tænkte eksempler, ikke kundecases. Det står på hver side.

export interface Eksempel {
  titel: string;
  foer: string; // scene med ugedag og klokkeslæt
  bagefter: string;
  tid: string;
}

export interface Branche {
  slug: string;
  navn: string; // bruges i ticker, menu og footer
  scene: string; // åbningsscene før H1
  h1: string;
  lead: string;
  smerte: string; // kort indledning til eksemplerne
  eksempler: Eksempel[];
  faq: { q: string; a: string }[];
  metaTitle: string;
  metaDesc: string;
  hook: string; // én genkendelig smerte i du-form, bruges på branchekort
  gruppe: 'haandvaerk' | 'produktion' | 'handel' | 'raadgivning' | 'restauration' | 'transport';
  soeg?: string; // ekstra søgeord, fx 'snedker byggefirma'
}

export const brancher: Branche[] = [
  {
    slug: 'toemrer',
    navn: 'Tømrer',
    scene: "Klokken er 21.30. Du sidder ved køkkenbordet med tilbuddet fra tirsdag. Kunden har ikke ringet. Det har han nok gjort til en anden.",
    h1: 'Kan du som tømrer bruge AI?',
    lead: 'Du er tømrer, ikke kontorassistent. Alligevel ryger aftenerne på tilbud, timesedler og mails. Det er dér, AI kan tage over, så du kan holde fri eller tage en opgave mere.',
    smerte: 'Sådan ser det typisk ud i et tømrerfirma med 5-20 mand. Kender du bare én af dem, er der timer at hente.',
    eksempler: [
      { titel: "Materialelisten på en kuvert", foer: "Mandag kl. 7.10 i tømmerhandlen. Du regner spær og plader ud på bagsiden af en kuvert.", bagefter: "Mål og fotos fra besigtigelsen er blevet til en liste. Du sender den fra bilen.", tid: "Typisk 1-2 t om ugen" },
      { titel: "Tilbuddet fra bilen", foer: "Tirsdag kl. 15.40 ude hos kunden. Det skriver jeg i aften, tænker du. Det bliver fredag.", bagefter: "Du indtaler opgaven i bilen. Udkastet med jeres egne priser er klar, før du er hjemme.", tid: "Typisk 2-4 t om ugen" },
      { titel: "Telefonen på stigen", foer: "Onsdag kl. 11. Tredje kunde i dag spørger, hvornår I kommer. Du svarer med én hånd på stigen.", bagefter: "Spørgsmålet har fået et udkast til svar. Du godkender det i frokostpausen med ét tryk.", tid: "Typisk 1-2 t om ugen" },
      { titel: "Timesedlerne", foer: "Fredag kl. 14. Sedler, sms'er og \"det skriver jeg lige senere\". Nogen skal taste det hele ind før weekenden.", bagefter: "Svendene har indtalt dagen på et minut hver aften. Timerne ligger allerede på de rigtige sager.", tid: "Typisk 1-3 t om ugen" },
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
    scene: "Lørdag formiddag. Du leder efter fotos af en revnet sokkel på tre forskellige telefoner. Forsikringen vil have rapporten mandag.",
    h1: 'Kan du som murer bruge AI?',
    lead: 'Murerarbejde kan ikke laves af en computer. Men tilbuddene, dokumentationen og bøvlet med kunder og leverandører kan. Det er de timer, du kan få tilbage.',
    smerte: 'Sådan ser det typisk ud hos en murermester med en lille håndfuld folk.',
    eksempler: [
      { titel: "Leverandørmails", foer: "Mandag kl. 8. Ti mails med priser og leveringstider. Du tjekker dem én ad gangen.", bagefter: "Mailene er sorteret. Den ene ordre, hvor prisen er steget, er markeret.", tid: "Typisk 1 t om ugen" },
      { titel: "Lidt ekstra hos kunden", foer: "Tirsdag kl. 13. Kunden beder om at få pudset muren bag garagen med. Det bliver aldrig skrevet ned.", bagefter: "Du siger det ind i telefonen på stedet. Kunden har godkendt tillægget på mail, før du har pakket sammen.", tid: "Penge, du ellers mister" },
      { titel: "Tilbuddet ved køkkenbordet", foer: "Onsdag kl. 19.30. Opmåling i dag, tilbud i aften. Kunden venter alligevel en uge.", bagefter: "Mål og et par ord fra bilen er blevet til et udkast. Du retter to linjer og sender det.", tid: "Typisk 2-3 t om ugen" },
      { titel: "Rapporten til forsikringen", foer: "Torsdag kl. 16. Fotos ligger på tre telefoner. Rapporten skrives fra hukommelsen.", bagefter: "Fotos er samlet på sagen og er blevet til en kort rapport med det, forsikringen beder om.", tid: "Typisk 1-2 t pr. sag" },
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
    scene: "Mandag morgen. Per havde sidste arbejdsdag fredag. Maskine 4 driller, og ingen ved, hvorfor den skal startes på hans måde.",
    h1: 'Kan din produktion bruge AI?',
    lead: 'Maskinerne kører. Det er alt omkring dem, der æder timer: rapporter, ordrer, tegninger og den viden, der kun sidder i hovedet på én medarbejder.',
    smerte: 'Sådan ser det typisk ud i en produktionsvirksomhed med 20-100 ansatte.',
    eksempler: [
      { titel: "Ugerapporten", foer: "Mandag kl. 7. Tallene skal hentes i hånden fra tre systemer. Det tager hele formiddagen.", bagefter: "Rapporten har samlet sig selv i nat og ligger klar i indbakken.", tid: "Typisk 3-6 t om måneden" },
      { titel: "Maskine 4", foer: "Mandag kl. 9.30. Den nye operatør står ved maskinen. Den eneste, der kunne svare, er gået på pension.", bagefter: "Pers erfaringer blev samlet, før han gik. Operatøren spørger og har et svar på et minut.", tid: "Svært at sætte tal på" },
      { titel: "Ordren på PDF", foer: "Onsdag kl. 10. En ordre kommer på mail. Nogen taster den ind, og fejlen opdages først ved levering.", bagefter: "Ordren er læst og ligger klar til godkendelse. Et forkert varenummer er markeret.", tid: "Typisk 3-5 t om ugen" },
      { titel: "Tilbud på et nyt emne", foer: "Fredag kl. 12. Kalkulationen tager en halv dag, fordi alt slås op forfra.", bagefter: "Tre lignende sager ligger klar som udgangspunkt. Du har et overslag efter en time.", tid: "Typisk 2-4 t pr. tilbud" },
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
    scene: "Søndag aften. 14 nye varer står på lageret uden tekst, og indbakken har 23 mails om, hvor pakken er.",
    h1: 'Kan din butik bruge AI?',
    lead: 'Kunderne vil have svar med det samme, produkterne skal beskrives, og lageret skal passe. Meget af det kan AI tage sig af, så du får tid til at sælge.',
    smerte: 'Sådan ser det typisk ud i en butik eller webshop med 5-30 ansatte.',
    eksempler: [
      { titel: "Hvor er min pakke?", foer: "Mandag kl. 9. 23 mails fra weekenden. De fleste spørger om det samme.", bagefter: "De faste spørgsmål blev besvaret i weekenden. Tre svære venter på dig.", tid: "Typisk 3-6 t om ugen" },
      { titel: "Nye varer uden tekst", foer: "Tirsdag kl. 14. Varerne er på lager, men ligger uden ordentlig tekst i ugevis.", bagefter: "Teksterne er skrevet ud fra leverandørens data i jeres tone. Du retter og udgiver.", tid: "Typisk 2-4 t om ugen" },
      { titel: "Næste bestilling", foer: "Torsdag kl. 10. Du bestiller ud fra hukommelsen og sidder med for meget af det forkerte.", bagefter: "Salgstal og sæson er blevet til et forslag. Du justerer og sender ordren.", tid: "Penge bundet i lager" },
      { titel: "Nyhedsbrevet", foer: "Fredag kl. 15. Du ved, det sælger. Men det tager en hel aften, så det bliver ikke sendt.", bagefter: "Et udkast med ugens varer er klar på et kvarter. Det går ud samme eftermiddag.", tid: "Typisk 2 t om ugen" },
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
    scene: "Kl. 21. Kundemødet sluttede kl. 15, og du sidder stadig ved køkkenbordet og skriver noterne rene.",
    h1: 'Kan du som rådgiver bruge AI?',
    lead: 'Du sælger timer og viden. Hver time, der går til referater, mails og opsamling, er en time, du ikke kan fakturere. Det er her, AI betaler sig hurtigst.',
    smerte: 'Sådan ser det typisk ud hos en revisor, advokat eller rådgiver med 5-30 ansatte.',
    eksempler: [
      { titel: "Bilagene mangler igen", foer: "Mandag kl. 8.30. Samme kunder, samme manglende bilag, samme mail som sidste kvartal.", bagefter: "Manglerne er fundet, og kunden har fået en venlig liste. Du skrev ikke en linje.", tid: "Typisk 2-3 t om ugen" },
      { titel: "Referatet", foer: "Tirsdag kl. 15. Kundemødet er slut. Referatet venter til i aften.", bagefter: "Referat og opgaveliste er sendt, før du er tilbage ved bilen.", tid: "Typisk 2 t om ugen" },
      { titel: "Notatet, du har skrevet før", foer: "Onsdag kl. 10. Du har skrevet om emnet ti gange, men starter forfra.", bagefter: "Dine tidligere notater er grundlaget for et første udkast. Du skriver kun det nye.", tid: "Typisk 2-4 t om ugen" },
      { titel: "Den nye spørger igen", foer: "Torsdag kl. 13. Den nye medarbejder spørger, hvordan I gør med årsafslutningen.", bagefter: "Jeres procedurer er samlet. Svaret findes uden at forstyrre nogen.", tid: "Typisk 1-3 t om ugen" },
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
    scene: "Søndag kl. 22. Køkkenet er lukket, og du sidder med vagtplanen og en Messenger-tråd med 64 ulæste beskeder.",
    h1: 'Kan din restaurant bruge AI?',
    lead: 'Gæsterne mærker ikke AI. De mærker, at du har mere tid i salen. Vagtplan, bestillinger og anmeldelser kan klares på en brøkdel af tiden.',
    smerte: 'Sådan ser det typisk ud på en restaurant eller café med 5-40 ansatte.',
    eksempler: [
      { titel: "Varebestillingen", foer: "Mandag kl. 10. Du bestiller for meget fisk til en stille tirsdag og for lidt til lørdag.", bagefter: "Bookinger, vejrudsigt og sidste års salg er blevet til et forslag. Du retter to linjer.", tid: "Mindre madspild" },
      { titel: "Ny menu", foer: "Onsdag kl. 15. Ny menu betyder nye tekster, ny allergenliste og opdatering tre steder.", bagefter: "Tekster og allergenliste er lavet ud fra opskrifterne og opdateret samlet.", tid: "Typisk 2-3 t pr. menu" },
      { titel: "Anmeldelserne", foer: "Fredag kl. 23.30. Du vil gerne svare, men det bliver aldrig til noget efter lukketid.", bagefter: "Et personligt udkast til svar ligger klar. Du godkender fra sofaen.", tid: "Typisk 1 t om ugen" },
      { titel: "Vagtplanen", foer: "Søndag kl. 22. Ønsker, sygdom og bytte i en tråd. Planen laves om tre gange.", bagefter: "Et udkast ud fra bookinger og personalets ønsker er klar. Du er færdig kl. 22.20.", tid: "Typisk 2-3 t om ugen" },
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
  {
    slug: 'el-og-vvs',
    navn: 'El og VVS',
    scene: "Kl. 19.15 ringer kontoret: Hvad blev der skiftet hos kunden i Svebølle i tirsdags? Montøren kan ikke huske det.",
    h1: 'Kan du som installatør bruge AI?',
    lead: 'Dine folk er ude hos kunderne hele dagen. Så ender servicerapporter, materialeforbrug og tilbud på kontoret eller hos dig om aftenen. Det er de timer, AI kan tage.',
    smerte: 'Sådan ser det typisk ud hos en el- eller VVS-installatør med 5-30 montører.',
    eksempler: [
      { titel: "Telefonen i tavlen", foer: "Mandag kl. 7.30. Kunder vil have en tid, og du står med hænderne i et skab.", bagefter: "Henvendelserne er samlet og sorteret. Du sender svarene i frokostpausen.", tid: "Typisk 1-2 t om ugen" },
      { titel: "Servicerapporten", foer: "Tirsdag kl. 14. Rapporten skal skrives bagefter. Kontoret ringer og spørger, hvad der blev skiftet.", bagefter: "Et par fotos og en talebesked er blevet til en færdig rapport, før montøren kører videre.", tid: "Typisk 2-4 t om ugen" },
      { titel: "Fittings fra bilen", foer: "Onsdag kl. 11. Fittings og kabler fra bilen kommer aldrig med på regningen.", bagefter: "Montøren nævner forbruget i talebeskeden. Det står på fakturaen.", tid: "Penge, du ellers mister" },
      { titel: "Tilbud på et badeværelse", foer: "Torsdag kl. 20. Du regner fra bunden, selvom du har lavet hundrede magen til.", bagefter: "En tidligere sag er skabelonen. Du retter kun det, der er anderledes.", tid: "Typisk 2-3 t om ugen" },
    ],
    faq: [
      { q: 'Kan det bruges sammen med vores sagssystem?', a: 'Det finder vi ud af i analysen. Mange af de systemer, installatører bruger, kan arbejde sammen med AI, så I ikke skal skifte.' },
      { q: 'Skal montørerne sidde ved en computer?', a: 'Nej. Det meste virker fra telefonen med fotos og talebeskeder, som de bruger i forvejen.' },
    ],
    metaTitle: 'AI til el og VVS i Kalundborg | Rieck',
    metaDesc: 'Kan du som el- eller VVS-installatør bruge AI? Servicerapporter, materialer og tilbud på kortere tid. Lokal AI-analyse i Kalundborg.',
    hook: "Skrives servicerapporterne først om aftenen?",
    gruppe: 'haandvaerk',
    soeg: 'elektriker el-installatør vvs blikkenslager vvs-installatør smed varme ventilation installatør',
  },
  {
    slug: 'autovaerksted',
    navn: 'Autoværksted',
    scene: "Kl. 10.20. Liften står tom, fordi kl. 10-kunden ikke kom. Telefonen ringer for tredje gang: Er bilen klar?",
    h1: 'Kan dit autoværksted bruge AI?',
    lead: 'Mekanikerne skal skrue, ikke sidde ved skranken. Men tidsbestilling, overslag og "er bilen klar?" æder dagen. Det er de timer, AI kan give dig tilbage.',
    smerte: 'Sådan ser det typisk ud på et værksted med 5-20 ansatte.',
    eksempler: [
      { titel: "Hullet i tidsbogen", foer: "Mandag kl. 8. En aflysning opdages for sent, og liften står tom.", bagefter: "Kunden blev mindet om tiden i går. Den ledige tid er tilbudt en på ventelisten.", tid: "Flere timer, der kan faktureres" },
      { titel: "Ekstra fejl", foer: "Tirsdag kl. 11. Mekanikeren finder noget mere. Det tager en halv dag at få fat i kunden.", bagefter: "Fotos og en kort forklaring er sendt. Kunden har godkendt med ét tryk inden frokost.", tid: "Kortere ventetid på liften" },
      { titel: "Overslaget", foer: "Onsdag kl. 13. Dele og timer slås op forfra, og kunden venter på et svar.", bagefter: "Et udkast ud fra tidligere reparationer og jeres priser er klar, mens kunden står ved skranken.", tid: "Typisk 2-3 t om ugen" },
      { titel: "Er bilen klar?", foer: "Torsdag kl. 15. Tredje opkald i dag. Nogen må gå ud og spørge mekanikeren.", bagefter: "Kunden fik en sms, da bilen var klar. Telefonen er stille.", tid: "Typisk 3-5 t om ugen" },
    ],
    faq: [
      { q: 'Kan det kobles på vores værkstedssystem?', a: 'Det ser vi på i analysen. Du får besked om, hvad der kan lade sig gøre, før du bruger penge på det.' },
      { q: 'Vil kunderne ikke hellere tale med et menneske?', a: 'Til de svære ting, ja. Men "er bilen klar?" vil de fleste hellere have svar på med det samme i en sms.' },
    ],
    metaTitle: 'AI til autoværksteder i Kalundborg | Rieck',
    metaDesc: 'Kan dit autoværksted bruge AI? Færre opkald, hurtigere overslag og en fyldt tidsbog. Lokal AI-analyse i Kalundborg.',
    hook: "Ringer kunderne hele dagen: er bilen klar?",
    gruppe: 'transport',
    soeg: 'bilværksted mekaniker værksted auto bilforhandler dækcenter pladeslager lakering',
  },
  {
    slug: 'vognmand-og-transport',
    navn: 'Vognmand og transport',
    scene: "Fredag kl. 16. En stak fragtbreve fra hele ugen ligger i førerhuset. Fakturaerne kan ikke sendes, før nogen har tastet dem ind.",
    h1: 'Kan du som vognmand bruge AI?',
    lead: 'Bilerne kører, men papirerne halter. Fragtbreve, kørsel, ordrer og "hvornår kommer I?" fylder på kontoret. Det er de timer, AI kan tage over.',
    smerte: 'Sådan ser det typisk ud hos en vognmand med 5-40 chauffører.',
    eksempler: [
      { titel: "Ordrerne fra weekenden", foer: "Mandag kl. 6.30. Mail, sms og telefonsvarer. Nogen skriver det hele ind i planlægningen.", bagefter: "Ordrerne er læst og ligger klar til planlægning. To med uklar adresse er markeret.", tid: "Typisk 3-5 t om ugen" },
      { titel: "Hvornår kommer bilen?", foer: "Tirsdag kl. 10. Kunden ringer, og disponenten ringer videre til chaufføren.", bagefter: "Kunden har fået et forventet tidspunkt automatisk. Ingen ringede rundt.", tid: "Typisk 2-4 t om ugen" },
      { titel: "Ventetid og tillæg", foer: "Torsdag kl. 15. Ventetid på havnen og tillæg samles fra flere steder, før regningen kan sendes.", bagefter: "Ventetid og tillæg er noteret på turen. Fakturaen er klar, når bilen er hjemme.", tid: "Typisk 2-3 t om ugen" },
      { titel: "Fragtbrevene", foer: "Fredag kl. 16. Papirerne har ligget i førerhuset hele ugen.", bagefter: "Chaufføren tog et foto ved hver levering. Oplysningerne ligger på de rigtige ture.", tid: "Hurtigere fakturering" },
    ],
    faq: [
      { q: 'Vi har allerede et flåde­styrings­system. Er der mere at hente?', a: 'Ofte ja. De fleste systemer kan levere data, men timerne forsvinder i alt det rundt om: mails, papirer og opkald.' },
      { q: 'Skal chaufførerne lære noget nyt?', a: 'Så lidt som muligt. Et foto eller en talebesked er som regel nok.' },
    ],
    metaTitle: 'AI til vognmænd og transport i Kalundborg | Rieck',
    metaDesc: 'Kan du som vognmand bruge AI? Ordrer, fragtbreve og afregning på kortere tid. Lokal AI-analyse i Kalundborg.',
    hook: "Ligger fragtbrevene i førerhuset i ugevis?",
    gruppe: 'transport',
    soeg: 'vognmand transport fragt logistik chauffør lastbil kran entreprenørmaskiner havn spedition',
  },
];

