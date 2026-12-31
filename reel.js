// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'What I thought about\non the last train', hookTop: 28, bg: '#120f1e', split: .66, ready: w => !!w.site,
  music: { root: 52, scale: 'dorian', chords: [0, 6, 3, 4], bpm: 78, lead: 'piano', seed: 19, pad: .8, bass: true, drums: .25 }, siteSound: .6,
  async play(r) {
    const s = r.win.site; s.again();
    r.code('train.js', `// near things go fast, far things stay\nfor (const layer of view)\n  layer.x -= speed / layer.distance;`, 3); await r.wait(2.8); r.hideHook(); await r.wait(.5); for (let i = 0; i < 5; i++) { s.station(); if (i === 1) r.code('sign.js', `train.onStation = station => {\n  station.sign.say(thoughts.next());\n};`, 1.8); await r.wait(r.short ? 2.05 : 2.9); }
    r.code('home.js', `train.slowDown();\nstation.sign.say("home");`, 1); await r.wait(.7);
    r.mark('finale'); s.home(); r.full(1.4); await r.wait(r.short ? 8 : 10);
    await r.note('Noor,', 'It was so cold, and<br>you waited outside.', 'Yours, Sam', r.short ? 2.8 : 3.8, 17); await r.fade(.5);
  }
};
