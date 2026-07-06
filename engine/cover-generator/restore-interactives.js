/* Live cleanup B (Roman 2026-07-02: keep interactives in the mix — one render per unit, choice varies):
   - WPV: restore Type I-IV explorer REPLACING its twin table (H3 deep-dives remain)
   - HCAHPS: restore domains explorer REPLACING the 12-row domains table
   - CARF: restore the process explorer at its original spot (twin is prose depth = navigation, not duplication)
   - Therapeutic: insert the never-shipped non-therapeutic QUIZ after the habits table (interaction, not duplication) */
const fs = require('fs');
const path = require('path');
const { createClient } = require('@sanity/client');

const ROOT = '/Users/shauk/Desktop/Projects/EducateMe/AI/Content engine SEO:GEO trainio';
const ARTS = path.join(ROOT, 'Blog articles engine/articles');
const env = {};
fs.readFileSync(path.join(ROOT, '.env.local'), 'utf8').split('\n').forEach(l => {
  const i = l.indexOf('='); if (i < 0 || l.trim().startsWith('#')) return;
  env[l.slice(0, i).trim()] = l.slice(i + 1).trim();
});
const client = createClient({
  projectId: 'n2w2n2d7', dataset: 'production',
  apiVersion: '2024-10-01', token: env.SANITY_WRITE_TOKEN, useCdn: false,
});

const embedFromFinal = (slugDir, key) => {
  const doc = JSON.parse(fs.readFileSync(path.join(ARTS, slugDir, '08-sanity.final.json'), 'utf8'));
  const i = doc.body.findIndex(b => b._type === 'htmlEmbed' && b._key === key);
  if (i < 0) throw new Error('embed ' + key + ' not in ' + slugDir + ' final.json');
  return { embed: doc.body[i], prevKey: i > 0 ? doc.body[i - 1]._key : null };
};

(async () => {
  // WPV: replace table kn with the original embed km
  {
    const { embed } = embedFromFinal('workplace-violence-in-healthcare', 'km');
    const live = await client.fetch('*[_id=="workplace-violence-in-healthcare"][0]{"has": count(body[_key=="kn"])}');
    if (live.has !== 1) throw new Error('WPV table kn not found');
    await client.patch('workplace-violence-in-healthcare')
      .insert('replace', 'body[_key=="kn"]', [embed]).commit();
    console.log('WPV: table kn -> explorer km (fallback:', !!embed.fallbackImage, ')');
  }
  // HCAHPS: replace table k14 with the original embed k1j
  {
    const { embed } = embedFromFinal('how-to-improve-hcahps-scores', 'k1j');
    const live = await client.fetch('*[_id=="how-to-improve-hcahps-scores"][0]{"has": count(body[_key=="k14"])}');
    if (live.has !== 1) throw new Error('HCAHPS table k14 not found');
    await client.patch('how-to-improve-hcahps-scores')
      .insert('replace', 'body[_key=="k14"]', [embed]).commit();
    console.log('HCAHPS: table k14 -> explorer k1j (fallback:', !!embed.fallbackImage, ')');
  }
  // CARF: re-insert embed k2g after its original predecessor block
  {
    const { embed, prevKey } = embedFromFinal('carf-accreditation', 'k2g');
    if (!prevKey) throw new Error('CARF anchor missing');
    const live = await client.fetch('*[_id=="carf-accreditation"][0]{"has": count(body[_key=="' + prevKey + '"])}');
    if (live.has !== 1) throw new Error('CARF anchor ' + prevKey + ' not live');
    await client.patch('carf-accreditation')
      .insert('after', 'body[_key=="' + prevKey + '"]', [embed]).commit();
    console.log('CARF: process explorer k2g restored after', prevKey, '(fallback:', !!embed.fallbackImage, ')');
  }
  // Therapeutic: insert the quiz (never shipped) after the non-therapeutic table k39
  {
    const html = fs.readFileSync(path.join(ARTS, 'therapeutic-communication/interactives/non-therapeutic-quiz.html'), 'utf8').trim();
    const png = path.join(ARTS, 'therapeutic-communication/assets/inline-2-quiz.png');
    const asset = await client.assets.upload('image', fs.readFileSync(png), { filename: 'non-therapeutic-quiz-fallback.png' });
    const embed = {
      _type: 'htmlEmbed', _key: 'ktcquiz', mode: 'inline',
      title: 'Spot the non-therapeutic response', height: 560, html,
      fallbackImage: { _type: 'image', alt: 'Quiz: pick the therapeutic response to each patient statement', asset: { _type: 'reference', _ref: asset._id } },
    };
    const live = await client.fetch('*[_id=="therapeutic-communication"][0]{"has": count(body[_key=="k39"]), "quiz": count(body[_key=="ktcquiz"])}');
    if (live.quiz > 0) { console.log('Therapeutic: quiz already present, skipping'); }
    else {
      if (live.has !== 1) throw new Error('Therapeutic table k39 not found');
      await client.patch('therapeutic-communication')
        .insert('after', 'body[_key=="k39"]', [embed]).commit();
      console.log('Therapeutic: non-therapeutic quiz inserted after table k39 (fallback asset', asset._id + ')');
    }
  }
  console.log('\nDone. Interactive mix now: WPV, HCAHPS, CARF explorers + therapeutic quiz | table/prose: active-listening, JC, conflict, PX-vs-PS, NCA, best-ai');
})().catch(e => { console.error('ERR', e.stack || e.message); process.exit(1); });
