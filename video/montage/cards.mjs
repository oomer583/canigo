import puppeteer from 'puppeteer-core';
const G='#0b3d2e', Y='#f2b93b', BG='#f6f4ee';
const css=`*{box-sizing:border-box;margin:0}body{width:1920px;height:1080px;font-family:Inter,sans-serif;color:#14211b}
.card{width:1920px;height:1080px;background:${BG};display:flex;flex-direction:column;justify-content:center;padding:0 220px}
.card.dark{background:${G};color:#fff}
h1{font-size:120px;font-weight:800;letter-spacing:-2px}h2{font-size:84px;font-weight:800;margin-bottom:50px}
p.sub{font-size:48px;margin-top:28px;line-height:1.35;max-width:1300px}
li{font-size:46px;line-height:1.35;margin:0 0 30px 0;list-style:none;padding-left:70px;position:relative;max-width:1450px}
li:before{content:'';position:absolute;left:0;top:18px;width:30px;height:30px;border-radius:50%;background:${Y}}
.small{font-size:32px;opacity:.8;margin-top:60px;max-width:1450px;line-height:1.4}
.url{font-size:76px;font-weight:800;color:${Y};margin:40px 0}
.bar{position:absolute;left:0;right:0;bottom:0;height:140px;background:rgba(11,61,46,.93);color:#fff;font-size:42px;font-weight:600;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 120px;line-height:1.25}`;
const cards={
title:`<div class="card dark"><h1>CanIGo</h1><p class="sub">Steps, ramps, door width: know if you can get in, before you go.</p><p class="small" style="margin-top:80px">Arbiter Hacks V1 · General Track · a silent demo with captions</p></div>`,
hood:`<div class="card"><h2>Under the hood</h2><ul>
<li>Four open sources merged: OpenStreetMap, accessibility.cloud, Overture Maps, Mapillary photos.</li>
<li>The verdict is plain rules: your needs against a measured door width and step count. No AI guessing.</li>
<li>AI only turns a typed sentence into a search, and reads a street photo for a hint.</li>
<li>Every answer shows its source and date, and says measured or not measured.</li>
<li>City data is saved on the phone, so it works offline. 84 automated tests cover the rules.</li></ul></div>`,
end:`<div class="card dark"><h1>CanIGo</h1><p class="url">canigo-three.vercel.app</p><p class="sub" style="margin-top:0">Free, no account, installs as an app on your phone.</p><p class="small" style="font-size:38px;opacity:1;margin-top:50px">About these recordings: the screens are real recordings of the live app, made offline. The base map is hidden, street photos are not shown (they appear in the live app), and the sentence search plays back a real AI response captured earlier.</p><p class="small" style="font-size:34px;margin-top:30px">Data © OpenStreetMap contributors, accessibility.cloud, Overture Maps Foundation, volunteers. Photos: Mapillary (CC BY-SA).</p></div>`,
};
const caps={
intro:'Open CanIGo and say how you get around. No sign-up.',
ask:'Pick your city and a place. CanIGo says if the entrance works for you.',
split:'Same place, same door: a cane user and a wheelchair user get different answers.',
cafe:'Tap a category: where you can get in, and what is unchecked.',
sentence:'Or just type a sentence. It is turned into a search.',
redwhy:'A red answer always says why, and whether the entrance was measured.',
askphone:'Not measured? Copy a message in your language, or find their number.',
nearme:'One tap lists places near you that you can get into. Location is never stored.',
cities:'50 cities. Pick yours and its data stays on your phone.',
};
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
const p=await b.newPage();await p.setViewport({width:1920,height:1080});
for(const[k,h]of Object.entries(cards)){await p.setContent(`<style>${css}</style>${h}`);await p.screenshot({path:`montage/${k}.png`})}
for(const[k,t]of Object.entries(caps)){await p.setContent(`<style>${css}body{background:transparent}</style><div class="bar">${t}</div>`);await p.screenshot({path:`montage/cap_${k}.png`,omitBackground:true})}
await b.close();
