import type { APIRoute } from 'astro';
import { brancher } from '../data/brancher';
import { brancherEn } from '../data/brancher-en';

// /llms.txt: kort, maskinlæsbar oversigt til ChatGPT, Claude, Perplexity m.fl.
export const GET: APIRoute = () => {
  const s = 'https://rieck.ai';
  const body = `# Rieck

> Rieck er AI-rådgivning i Kalundborg for ejerledede virksomheder med 5-100 ansatte. Mikael Rieck laver en AI-analyse af virksomheden til fast pris 4.995 kr. ex moms: han interviewer 4-6 medarbejdere, finder de timer, der forsvinder i papirarbejde, og leverer en rapport med regnestykke inden for 2-3 uger. Den første snak på 30 minutter er gratis.

Rieck arbejder lokalt i Kalundborg og omegn (Høng, Gørlev, Svebølle, Jyderup, Holbæk, Slagelse) og mødes gerne ude hos kunden over en kop kaffe, i telefonen eller på video. Hjælp til at indføre løsningerne bagefter koster 995 kr. i timen. Telefon: +45 21 96 00 96. Virksomheden drives af RK Portals I/S, CVR 28823282.

## Ydelser

- [AI-analyse til fast pris](${s}/#pris): 4.995 kr. ex moms, interviews med 4-6 medarbejdere, rapport inden for 2-3 uger
- [Sådan foregår forløbet](${s}/#forloeb): fra gratis snak til rapport ved dit bord
- [Regn på, hvad spildte timer koster](${s}/#regn): beregner for timer og kroner
- [Ofte stillede spørgsmål](${s}/#faq)

## Brancher

${brancher.map((b) => `- [AI til ${b.navn.toLowerCase().replace('vvs', 'VVS')}](${s}/ai-til/${b.slug}/): ${b.metaDesc}`).join('\n')}
- [Alle brancher](${s}/ai-til/)

## Om Mikael

- [Om Mikael Rieck](${s}/#mikael): driver online marketing siden 2003, baggrund i revision og kapitalfond, medlem af Rotary Kalundborg, bor uden for Kalundborg

## Kontakt

- [Book en gratis snak](${s}/book/): 30 minutter, gratis og uforpligtende
- Telefon: +45 21 96 00 96 (hverdage 8-16)

## English

Rieck works in English too: the call, the interviews, the report and the follow-up. For international owners and managers in and around Kalundborg. Staff can be interviewed in English or Danish.

- [Rieck in English](${s}/en/): AI analysis for owner-run businesses in Kalundborg, fixed price DKK 4,995 excl. VAT
- [Book a free call](${s}/en/book/): 30 minutes, free, in English
${brancherEn.map((b) => `- [AI for ${b.navn.toLowerCase()}](${s}/en/ai-for/${b.slug}/): ${b.metaDesc}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
