// IndexNow: fortæller Bing (og dermed ChatGPT-søgning og Copilot), Yandex m.fl. om sitets sider efter hver production-deploy.
// Nøglen ligger offentligt i /2ebccf92fc961f90cf93c3475f73118a.txt, sådan som IndexNow kræver.
import { readFileSync } from 'node:fs';

const KEY = '2ebccf92fc961f90cf93c3475f73118a';
const HOST = 'rieck.ai';

export const onSuccess = async ({ constants }) => {
  if (process.env.CONTEXT !== 'production') return;
  try {
    const xml = readFileSync(`${constants.PUBLISH_DIR}/sitemap-0.xml`, 'utf8');
    const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    });
    console.log(`IndexNow: ${urlList.length} URL'er sendt, svar ${res.status}`);
  } catch (e) {
    console.log('IndexNow fejlede (deployet er ikke påvirket):', e.message);
  }
};
