/* One shared store. The website, both apps and the admin portal read and write it, which is why they stay in sync.
   In the real product this file becomes the server + database + realtime channel. */
(function () {
  const KEY = 'sambandh-mock-v5', MIN = 60e3, HR = 60 * MIN, DAY = 24 * HR;
  const now = () => Date.now();
  let n = 1;
  const uid = () => 'i' + (n++) + Math.random().toString(36).slice(2, 6);
  const pk = (a, b) => [a, b].sort().join('|');

  function seed() {
    const t = now(), S = {
      interests: [], msgs: [], marks: {}, votes: {}, notes: {}, visits: [], contacts: {}, saved: {}, kund: {}, crit: {}, set: {}, prem: {}, notifs: [], photoReq: {}, meets: [], edits: {}, reports: [], stories: [], calls: [],
      addons: Object.fromEntries(ADDONS.map(a => [a[0], true])), log: null,
      status: { SB2466: 'review', SB1354: 'review', SB1283: 'review' }, // anything not listed is active
      solo: { SB1105: true, SB2278: true }, // the candidate uses the profile alone: no parents' login, no parents' room
      pics: { SB1042: ['SB1042', 'SB1042g1', 'SB1042g2'], SB2087: ['SB2087', 'SB2087g1'], SB1105: ['SB1105'] }, main: {}, mpic: {},
      adm: null
    };
    Object.keys(S.pics).forEach(p => { S.pics[p] = S.pics[p].map(f => ({ id: f, f, st: 'ok' })); });
    const mk = (from, by, to, status, ago, msg, rby) => S.interests.push({ id: uid(), from, by: from + ':' + by, to, status, t: t - ago, msg: msg || '', rby: rby ? to + ':' + rby : null, wait: null, rem: [] });
    const say = (from, by, to, room, text, ago, read = true) => S.msgs.push({ id: uid(), k: pk(from, to), from, by: from + ':' + by, to, room, kind: 'text', text, t: t - ago, read: read ? FAM[to].filter(m => !S.solo[to] || m.rel === 'Self').filter(m => sees(m, room)).map(m => m.id).concat(from + ':' + by) : [from + ':' + by] });
    // Ananya <-> Aarav: already connected, both sides are playable
    mk('SB2087', 'father', 'SB1042', 'accepted', 6 * DAY, 'Namaste. We liked Ananya’s profile. Our son Aarav works in Jaipur. Please see his biodata.', 'mother');
    say('SB2087', 'father', 'SB1042', 'all', 'Namaste ji. Thank you for accepting. We are from Bikaner, settled in Jaipur for thirty years.', 5 * DAY);
    say('SB1042', 'mother', 'SB2087', 'all', 'Namaste. We are happy to connect. Ananya is in Indore with us, she works from home three days a week.', 5 * DAY - 2 * HR);
    say('SB2087', 'self', 'SB1042', 'all', 'Hello aunty, hello Ananya. I saw your illustration work on your profile. The Indore street series is lovely.', 4 * DAY);
    say('SB1042', 'self', 'SB2087', 'all', 'Thank you! That one took me a whole monsoon.', 4 * DAY - HR);
    say('SB2087', 'mother', 'SB1042', 'elders', 'Sunita ji, can we speak on Sunday after lunch? I would like to know more about your family.', 2 * DAY);
    say('SB1042', 'mother', 'SB2087', 'elders', 'Yes, of course. After three is good for us.', 2 * DAY - HR);
    say('SB2087', 'self', 'SB1042', 'us', 'Okay, honest question. Tea or coffee?', 20 * HR);
    say('SB1042', 'self', 'SB2087', 'us', 'Tea. This was a test, wasn’t it?', 19 * HR);
    say('SB2087', 'self', 'SB1042', 'us', 'It was. You passed.', 18 * HR, false);
    say('SB2087', 'father', 'SB1042', 'all', 'We will be in Indore on the 10th for a wedding. It would be good to meet your family.', 3 * HR, false);
    // Ananya's interests
    mk('SB2156', 'mother', 'SB1042', 'pending', 5 * HR, 'Namaste. Kunal is our younger son. He looks after the business with his father. We felt both families would match well.');
    mk('SB2203', 'self', 'SB1042', 'pending', 26 * HR, 'Hi Ananya, I liked that you wrote about sharing work at home. Same here.');
    mk('SB2377', 'father', 'SB1042', 'pending', 3 * DAY, '');
    mk('SB2241', 'father', 'SB1042', 'declined', 12 * DAY, '', 'self');
    mk('SB1042', 'father', 'SB2114', 'pending', 2 * DAY, 'Namaste. Please have a look at our daughter’s profile.');
    mk('SB1042', 'self', 'SB2345', 'accepted', 9 * DAY, 'Hi Yash, would love to know how London is treating you.', 'self');
    say('SB2345', 'self', 'SB1042', 'all', 'Hi Ananya! London is grey, but the work is good. I am home for Holi, and my parents are in Jaipur.', 7 * DAY);
    say('SB1042', 'father', 'SB2345', 'all', 'Hello Yash. Would you consider moving back to India?', 6 * DAY);
    say('SB2345', 'mother', 'SB1042', 'all', 'Namaste. We have been asking him the same question!', 6 * DAY - HR);
    S.interests[1].wait = { by: 'SB1042:mother', t: t - 2 * HR };
    // Aarav's interests
    mk('SB1105', 'self', 'SB2087', 'pending', 8 * HR, 'Hello Aarav, we are both in Jaipur. Shall our families talk?');
    mk('SB1209', 'mother', 'SB2087', 'pending', 30 * HR, 'Namaste. Kavya is our only daughter. Please see her profile.');
    mk('SB2087', 'mother', 'SB1138', 'pending', 4 * DAY, '');
    // Ishita uses her profile alone. Harsh does too, so their chat has just the two of them.
    mk('SB2402', 'father', 'SB1105', 'pending', 7 * HR, 'Namaste. We saw your profile and liked it. Please see Raghav’s profile.');
    mk('SB2278', 'self', 'SB1105', 'accepted', 6 * DAY, 'Hi Ishita, I run a small startup in Mumbai. Would love to talk.', 'self');
    say('SB2278', 'self', 'SB1105', 'all', 'Thanks for accepting. I handle this profile on my own, by the way.', 5 * DAY);
    say('SB1105', 'self', 'SB2278', 'all', 'Same here. That makes it simple.', 5 * DAY - HR);
    say('SB2278', 'self', 'SB1105', 'all', 'Are you in Jaipur this weekend?', 4 * HR, false);
    S.marks = { SB1042: { fav: { SB2345: 'SB1042:self' }, short: { SB2087: 'SB1042:mother', SB2114: 'SB1042:father', SB2345: 'SB1042:self' }, ignore: {}, block: {} }, SB2087: { fav: { SB1042: 'SB2087:self' }, short: { SB1042: 'SB2087:father', SB1105: 'SB2087:mother' }, ignore: {}, block: {} } };
    S.votes = { SB1042: { SB2087: { 'SB1042:mother': 'yes', 'SB1042:father': 'yes', 'SB1042:self': 'maybe' }, SB2114: { 'SB1042:father': 'yes' }, SB2156: { 'SB1042:mother': 'yes' } }, SB2087: { SB1042: { 'SB2087:father': 'yes', 'SB2087:self': 'yes' } } };
    S.notes = { SB1042: { SB2087: [{ by: 'SB1042:father', text: 'Spoke to Joshi ji in Jaipur. He knows the family well.', t: t - 3 * DAY }] }, SB2087: {} };
    ['SB2087:father', 'SB2114:self', 'SB2278:self', 'SB2156:mother', 'SB2310:self'].forEach((m, i) => S.visits.push({ by: m, to: 'SB1042', t: t - (i + 1) * 7 * HR }));
    ['SB1042:mother', 'SB1172:self', 'SB1317:father', 'SB1105:self'].forEach((m, i) => S.visits.push({ by: m, to: 'SB2087', t: t - (i + 1) * 9 * HR }));
    ACCOUNTS.forEach(a => {
      S.crit[a] = Object.assign({}, PR[a].crit);
      S.prem[a] = true; S.contacts[a] = {}; S.kund[a] = [];
      S.saved[a] = [{ id: uid(), name: a === 'SB1042' ? 'CA or MBA, within 5 years' : 'Rajasthan, vegetarian', q: a === 'SB1042' ? { edu: ['CA', 'MBA'] } : { diet: 'Vegetarian', state: 'Rajasthan' } }];
      S.set[a] = { sugg: 'All', freq: 'Once a day', engine: false, showCrit: true, horo: true, vis: 'All members', name: 'Premium members', visits: true, hideLogin: false, receipts: true, email: true, sms: true, push: true, parentsSend: true, parentsAccept: true, needOk: true, parentsContact: true };
    });
    S.contacts.SB1042.SB2087 = t - 4 * DAY;
    S.meets.push({ id: uid(), k: pk('SB1042', 'SB2087'), from: 'SB2087', by: 'SB2087:mother', to: 'SB1042', type: 'Phone call', day: 'Sunday', time: '3:30 pm', who: 'Parents', status: 'ok', rby: 'SB1042:mother', t: t - 2 * DAY });
    note(S, 'SB1042', 'elders', 'SB2156:mother', 'sent an interest for Kunal', ['profile', 'SB2156'], 5 * HR);
    note(S, 'SB1042', 'self', 'SB1042:mother', 'said yes to Kunal Bajaj. Your OK is needed.', ['interests'], 2 * HR);
    note(S, 'SB2087', 'all', 'SB1105:self', 'sent an interest', ['profile', 'SB1105'], 8 * HR);
    S.stories = [['Palak and Sumit', 'Ajmer, married November 2026', 'Our mothers spoke for a month before we did. When we finally met, there was nothing left to be nervous about.', 'new']];
    S.adm = {
      price: 3000,
      queue: { SB2466: { t: t - 2 * HR, flag: '' }, SB1354: { t: t - 5 * HR, flag: '' }, SB1283: { t: t - 21 * HR, flag: 'Name on the ID card is spelled “Shrutee”' } },
      photos: [{ id: uid(), pid: 'SB2278', n: 2, by: 'SB2278:self', t: t - 3 * HR, status: 'new', flag: '' }, { id: uid(), pid: 'SB1317', n: 1, by: 'SB1317:mother', t: t - 9 * HR, status: 'new', flag: 'Other people in the background' }],
      reports: [{ id: uid(), about: 'SB2310', by: 'SB1172:self', reason: 'Asked for money', t: t - 4 * HR, status: 'open', note: 'He asked for ₹20,000 for a “visa problem” in the third message.' }, { id: uid(), about: 'SB2377', by: 'SB1209:mother', reason: 'Fake profile or photo', t: t - 26 * HR, status: 'open', note: 'The photo looks different from the video call.' }, { id: uid(), about: 'SB2203', by: 'SB1246:self', reason: 'Rude or improper messages', t: t - 5 * DAY, status: 'closed', act: 'Warned', note: '' }],
      tickets: [{ id: uid(), by: 'SB1042:father', kind: 'Service issue', text: 'I changed my phone. How do I log in with the new number?', t: t - 6 * HR, status: 'open', reply: '' }, { id: uid(), by: 'SB1105:self', kind: 'Feedback', text: 'Please add a filter for people who want to stay in the same city.', t: t - 2 * DAY, status: 'open', reply: '' }],
      pays: [['SB1317', 'father', 'UPI', 5 * HR, 'paid'], ['SB2114', 'mother', 'Card', 22 * HR, 'paid'], ['SB1246', 'self', 'Card', 2 * DAY, 'paid'], ['SB2241', 'father', 'UPI', 3 * DAY, 'failed'], ['SB2087', 'father', 'UPI', 6 * DAY, 'paid'], ['SB1042', 'mother', 'Net banking', 9 * DAY, 'paid']].map(x => ({ id: uid(), pid: x[0], by: x[0] + ':' + x[1], how: x[2], t: t - x[3], status: x[4], amt: 3000 })),
      news: [{ id: uid(), title: 'Holiday helpline hours', text: 'The helpline is open 10 am to 4 pm on 25 December.', to: 'Everyone', t: t - 3 * DAY }],
      log: [{ t: t - 5 * DAY, text: 'Warned Dev Daga after a report' }]
    };
    return S;
  }
  function note(S, to, aud, by, text, route, ago) { S.notifs.unshift({ id: uid(), to, aud, by, text, route, t: now() - (ago || 0), read: [] }); }
  function sees(m, room) { return room === 'all' || (room === 'us' ? m.rel === 'Self' : room === 'self' ? m.rel === 'Self' : m.rel !== 'Self'); }

  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
  if (!S || !S.addons || !S.interests || !S.adm) S = seed();

  const subs = [], TKEY = KEY + '-typing'; let was0 = 0;
  const Store = window.Store = {
    get s() { return S; }, sees, pk, uid,
    typing: {},
    on(f) { subs.push(f); },
    save(log) { if (log) S.log = { ...log, t: now() }; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } subs.forEach(f => f()); },
    ping() { subs.forEach(f => f()); },
    reset() { Object.keys(localStorage).filter(k => k.startsWith('sambandh-pic-')).forEach(k => localStorage.removeItem(k)); S = seed(); this.save(); },
    // ---- who uses a profile ----
    solo(pid) { return !!S.solo[pid]; },
    fam(pid) { return S.solo[pid] ? FAM[pid].slice(0, 1) : FAM[pid]; },
    setSolo(me, on) { if (on) { S.solo[me.pid] = true; S.interests.forEach(i => { if (i.to === me.pid) i.wait = null; }); } else delete S.solo[me.pid]; this.save({ by: me.id, text: on ? 'now uses the profile alone' : 'opened the profile for the family' }); },
    // ---- photos: the family sees every upload at once, others only after the admin approves it ----
    picOk(e, pid) { return e.st === 'ok' || (e.st === 'new' && (window.VIEWER === pid || window.VIEWER === 'admin')); },
    pics(pid) { return S.pics[pid] ? S.pics[pid].filter(e => this.picOk(e, pid)) : PR[pid].photos ? [{ id: pid, f: pid, st: 'ok' }] : []; },
    picCount(pid) { return S.pics[pid] ? this.pics(pid).length : PR[pid].photos; },
    mainPic(pid) { const l = this.pics(pid); return l.find(e => e.id === S.main[pid]) || l[0]; },
    addPic(me, src, own) { // own = a family member's own face, shown beside their messages
      const e = { id: uid() + now().toString(36), st: 'new' }; try { localStorage.setItem('sambandh-pic-' + e.id, src); } catch (x) { return null; }
      if (own) { S.mpic[me.id] = e; } else { S.pics[me.pid].push(e); S.main[me.pid] = e.id; (S.edits[me.pid] || (S.edits[me.pid] = {})).photo = 1; }
      S.adm.photos.unshift({ id: uid(), pid: me.pid, n: 0, pic: e.id, mem: own ? me.id : null, by: me.id, t: now(), status: 'new', flag: '' });
      this.save({ by: me.id, text: 'added a photo' }); return e;
    },
    delPic(me, id) { S.pics[me.pid] = S.pics[me.pid].filter(e => e.id !== id); S.adm.photos = S.adm.photos.filter(x => x.pic !== id); localStorage.removeItem('sambandh-pic-' + id); this.save({ by: me.id, text: 'removed a photo' }); },
    // ---- reads ----
    marks(a) { return S.marks[a] || (S.marks[a] = { fav: {}, short: {}, ignore: {}, block: {} }); },
    interest(a, b) { return S.interests.filter(i => (i.from === a && i.to === b) || (i.from === b && i.to === a)).sort((x, y) => y.t - x.t)[0] || null; },
    connected(a, b) { const i = this.interest(a, b); return !!i && i.status === 'accepted'; },
    live(id) { return !S.status[id]; }, // false while a profile is in review or suspended by the admin
    blocked(a, b) { return !this.live(b) || !!(this.marks(a).block[b] || this.marks(b).block[a]); },
    msgs(me, other, room) { const k = pk(me.pid, other), two = this.solo(me.pid) && this.solo(other); return S.msgs.filter(m => m.k === k && (!room || (S.addons.rooms && !two ? m.room : 'all') === room) && (S.addons.rooms || m.room === 'all') && sees(me, m.room)); },
    unread(me, other) { return S.msgs.filter(m => m.to === me.pid && (!other || m.from === other) && (S.addons.rooms || m.room === 'all') && sees(me, m.room) && !m.read.includes(me.id) && !this.blocked(me.pid, m.from)); },
    chats(me) { const o = {}; S.msgs.forEach(m => { if ((m.from === me.pid || m.to === me.pid) && sees(me, m.room) && (S.addons.rooms || m.room === 'all')) { const x = m.from === me.pid ? m.to : m.from; if (!o[x] || o[x].t < m.t) o[x] = m; } }); S.interests.forEach(i => { if (i.status === 'accepted' && (i.from === me.pid || i.to === me.pid)) { const x = i.from === me.pid ? i.to : i.from; if (!o[x]) o[x] = { t: i.t, none: 1 }; } }); return Object.entries(o).filter(([x]) => !this.blocked(me.pid, x)).sort((a, b) => b[1].t - a[1].t); },
    notifs(me) { return S.notifs.filter(x => x.to === me.pid && sees(me, x.aud) && x.by !== me.id); },
    list(a, kind) {
      const mk = this.marks(a), opp = Object.values(PR).filter(p => p.g !== PR[a].g && !this.blocked(a, p.id)), vis = opp.filter(p => !mk.ignore[p.id]);
      const by = (o) => Object.keys(o).map(i => PR[i]).filter(Boolean);
      const uniq = (l) => [...new Set(l)].map(i => PR[i]).filter(p => p && !this.blocked(a, p.id));
      const sc = (l) => l.sort((x, y) => this.fit(a, y.id).pct - this.fit(a, x.id).pct);
      switch (kind) {
        case 'partner': { const l = sc(vis.filter(p => this.fit(a, p.id).ok)), t = p => this.interest(a, p.id) ? 1 : 0; return l.sort((x, y) => t(x) - t(y)); }
        case 'reverse': return vis.filter(p => this.fit(p.id, a).ok);
        case 'daily': return sc(vis.filter(p => this.fit(a, p.id).ok && !this.interest(a, p.id))).slice(0, 5);
        case 'recent': return vis.sort((x, y) => x.joined - y.joined).slice(0, 6);
        case 'newphoto': return vis.filter(p => p.newPhoto && p.photos);
        case 'visitors': return uniq(S.visits.filter(v => v.to === a).sort((x, y) => y.t - x.t).map(v => v.by.split(':')[0]));
        case 'visited': return uniq(S.visits.filter(v => v.by.startsWith(a)).sort((x, y) => y.t - x.t).map(v => v.to));
        case 'contacts': return by(S.contacts[a] || {});
        case 'fav': return by(mk.fav); case 'short': return by(mk.short); case 'ignore': return by(mk.ignore); case 'block': return by(mk.block);
        default: return sc(vis);
      }
    },
    fit(a, b) { // how well profile b meets the partner criteria of a
      const c = S.crit[a] || PR[a].crit, p = PR[b], me = PR[a], w = [];
      const add = (ok, en, hi, bad) => w.push({ ok, en: ok ? en : bad, hi });
      add(p.age >= c.a1 && p.age <= c.a2, `Age ${p.age}, inside your range`, `उम्र ${p.age}, आपकी पसंद में`, `Age ${p.age}, outside ${c.a1} to ${c.a2}`);
      add(p.h >= c.h1 && p.h <= c.h2, `Height ${fmtH(p.h)}`, `कद ${fmtH(p.h)}`, `Height ${fmtH(p.h)}, outside your range`);
      add(!c.marital.length || c.marital.includes(p.marital), p.marital, p.marital, p.marital);
      add(!c.gotra || p.gotra !== me.gotra, `Different gotra (${p.gotra})`, `अलग गोत्र (${p.gotra})`, `Same gotra (${p.gotra})`);
      add(c.diet === 'Any' || p.diet === c.diet, p.diet, p.diet, p.diet);
      add(c.nri || p.country === 'India', `Lives in ${p.city}`, `${p.city} में रहते हैं`, `Lives in ${p.city}`);
      if (c.inc) add(p.inc >= c.inc, `Income ₹${p.inc} lakh`, `आय ₹${p.inc} लाख`, `Income ₹${p.inc} lakh`);
      const ex = (c.ex || []).includes(p.sur), miss = w.filter(x => !x.ok).length;
      const g = guna(a, b).total; w.push({ ok: g >= 18, en: `Kundali ${g}/36`, hi: `कुंडली ${g}/36` });
      const pct = Math.max(30, Math.round(100 - miss * 14 - (36 - g) * .9));
      return { pct, why: w, ok: !ex && (c.strict ? miss === 0 : miss <= 1) };
    },
    score(a) { const e = S.edits[a] || {}; const items = [['about', 'More about you', 'अपने बारे में', 12], ['famocc', 'Family occupation', 'परिवार का काम', 6], ['social', 'Social profile', 'सोशल प्रोफ़ाइल', 6], ['contact', 'Contact number', 'मोबाइल नंबर', 6], ['photo', 'Photograph', 'फ़ोटो', 3]]; const left = items.filter(i => !e[i[0]]); return { pct: 100 - left.reduce((s, i) => s + i[3], 0), left }; },
    // ---- writes ----
    visit(me, b) { if (!S.set[me.pid].visits) return; const l = S.visits.find(v => v.by === me.id && v.to === b); if (l) { l.t = now(); } else { S.visits.push({ by: me.id, to: b, t: now() }); } this.save({ by: me.id, text: `viewed ${PR[b].name}` }); },
    sendInterest(me, b, msg) {
      const it = { id: uid(), from: me.pid, by: me.id, to: b, status: 'pending', t: now(), msg: msg || '', rby: null, wait: null, rem: [] };
      S.interests.push(it); delete this.marks(me.pid).ignore[b];
      note(S, b, 'all', me.id, `sent an interest${me.rel === 'Self' ? '' : ' for ' + PR[me.pid].first}`, ['profile', me.pid]);
      note(S, me.pid, 'all', me.id, `sent an interest to ${PR[b].name}`, ['profile', b]);
      this.save({ by: me.id, text: `sent an interest to ${PR[b].name}` }); this.simAccept(it);
    },
    cancelInterest(me, id) { const i = S.interests.find(x => x.id === id); S.interests = S.interests.filter(x => x.id !== id); this.save({ by: me.id, text: `cancelled the interest to ${PR[i.to].name}` }); },
    remind(me, id) { const i = S.interests.find(x => x.id === id); i.rem.push({ by: me.id, t: now() }); note(S, i.to, 'all', me.id, 'sent a reminder about the interest', ['profile', me.pid]); this.save({ by: me.id, text: `reminded ${PR[i.to].name}` }); this.simAccept(i); },
    answer(me, id, yes) {
      const i = S.interests.find(x => x.id === id); if (!i) return; const st = S.set[me.pid], other = i.from;
      if (yes && me.rel !== 'Self' && S.addons.vote && st && st.needOk) {
        i.wait = { by: me.id, t: now() }; this.vote(me, other, 'yes', true);
        note(S, me.pid, 'self', me.id, `said yes to ${PR[other].name}. Your OK is needed.`, ['interests']);
        this.save({ by: me.id, text: `said yes to ${PR[other].name}, waiting for ${PR[me.pid].first}` }); return 'wait';
      }
      i.status = yes ? 'accepted' : 'declined'; i.rby = me.id; i.wait = null; i.rt = now();
      note(S, other, 'all', me.id, yes ? 'accepted your interest' : 'declined your interest', ['profile', me.pid]);
      note(S, me.pid, 'all', me.id, `${yes ? 'accepted' : 'declined'} ${PR[other].name}`, ['profile', other]);
      this.save({ by: me.id, text: `${yes ? 'accepted' : 'declined'} ${PR[other].name}` }); return yes ? 'yes' : 'no';
    },
    mark(me, b, k) { const m = this.marks(me.pid)[k], on = !m[b]; if (on) m[b] = me.id; else delete m[b]; const w = { fav: 'favourites', short: 'the shortlist', ignore: 'ignored profiles', block: 'blocked profiles' }[k]; if (k === 'short' && on) note(S, me.pid, 'all', me.id, `shortlisted ${PR[b].name}`, ['profile', b]); this.save({ by: me.id, text: `${on ? 'added' : 'removed'} ${PR[b].name} ${on ? 'to' : 'from'} ${w}` }); return on; },
    vote(me, b, v, quiet) { const o = S.votes[me.pid] || (S.votes[me.pid] = {}); (o[b] || (o[b] = {}))[me.id] = v; if (!quiet) { note(S, me.pid, 'all', me.id, `said “${{ yes: 'Yes', maybe: 'Thinking', no: 'No' }[v]}” for ${PR[b].name}`, ['profile', b]); this.save({ by: me.id, text: `gave an opinion on ${PR[b].name}` }); } },
    addNote(me, b, text) { const o = S.notes[me.pid] || (S.notes[me.pid] = {}); (o[b] || (o[b] = [])).push({ by: me.id, text, t: now() }); this.save({ by: me.id, text: `added a family note on ${PR[b].name}` }); },
    send(me, b, room, text, extra) {
      const m = Object.assign({ id: uid(), k: pk(me.pid, b), from: me.pid, by: me.id, to: b, room, kind: 'text', text, t: now(), read: [me.id] }, extra || {}); S.msgs.push(m);
      note(S, b, room, me.id, m.kind === 'voice' ? 'sent a voice note' : m.kind === 'meet' ? 'proposed a meeting' : `wrote: ${text.slice(0, 60)}`, ['chat', me.pid, room]);
      this.save({ by: me.id, text: `wrote to ${PR[b].first}’s family${room === 'us' ? ' (couple’s room)' : room === 'elders' ? ' (parents’ room)' : ''}` }); this.simReply(me, b, room, m);
    },
    read(me, b, room) { let ch = false; const two = this.solo(me.pid) && this.solo(b); S.msgs.forEach(m => { if (m.to === me.pid && m.from === b && (two || m.room === room) && sees(me, m.room) && !m.read.includes(me.id)) { m.read.push(me.id); ch = true; } }); if (ch) this.save(); },
    meet(me, b, room, d) { const x = { id: uid(), k: pk(me.pid, b), from: me.pid, by: me.id, to: b, status: 'wait', t: now(), ...d }; S.meets.push(x); this.send(me, b, room, `${d.type}, ${d.day} at ${d.time}`, { kind: 'meet', mid: x.id }); },
    meetAnswer(me, id, st) { const m = S.meets.find(x => x.id === id); m.status = st; m.rby = me.id; note(S, m.from, 'all', me.id, st === 'ok' ? `confirmed the ${m.type.toLowerCase()}` : 'asked for another time', ['meets']); this.save({ by: me.id, text: st === 'ok' ? `confirmed the ${m.type.toLowerCase()}` : 'asked for another time' }); },
    contact(me, b) { const c = S.contacts[me.pid]; if (!c[b]) c[b] = now(); this.save({ by: me.id, text: `viewed contact details of ${PR[b].name}` }); },
    setTyping(me, b, room) { const k = pk(me.pid, b) + room; clearTimeout((this.typing[k] || {}).h); const was = this.typing[k] && this.typing[k].by === me.id; if (!was || now() - was0 > 1200) { was0 = now(); try { localStorage.setItem(TKEY, JSON.stringify({ k, by: me.id, t: was0 })); } catch (e) { } } this.typing[k] = { by: me.id, h: setTimeout(() => { delete this.typing[k]; this.ping(); }, 2600) }; if (!was) this.ping(); },
    // ---- the admin portal ----
    admin: {
      log(text) { S.adm.log.unshift({ t: now(), text }); S.adm.log.length = Math.min(S.adm.log.length, 30); Store.save({ by: 'team:admin', text }); },
      tell(pid, text, route, by) { note(S, pid, !by ? 'all' : MEM[by].rel === 'Self' ? 'self' : 'elders', 'team:admin', text, route || ['notifs']); },
      review(id, ok) { delete S.adm.queue[id]; if (ok) delete S.status[id]; else S.status[id] = 'rejected'; this.log(`${ok ? 'Approved' : 'Sent back'} the profile of ${PR[id].name}`); },
      suspend(id, on) { if (on) S.status[id] = 'suspended'; else delete S.status[id]; this.log(`${on ? 'Suspended' : 'Restored'} ${PR[id].name}`); },
      photo(id, ok) { const x = S.adm.photos.find(q => q.id === id), e = x.pic && (x.mem ? S.mpic[x.mem] : (S.pics[x.pid] || []).find(q => q.id === x.pic)); x.status = ok ? 'ok' : 'no'; if (e && e.id === x.pic) e.st = x.status; this.tell(x.pid, ok ? 'approved your new photo' : 'could not approve your new photo. Please upload one with only your face.', ['photos']); this.log(`${ok ? 'Approved' : 'Declined'} a photo of ${PR[x.pid].name}`); },
      story(i, ok) { const x = S.stories[i]; x[3] = ok ? 'ok' : 'no'; this.log(`${ok ? 'Published' : 'Declined'} the story of ${x[0]}`); },
      report(id, act) { const x = S.adm.reports.find(q => q.id === id); x.status = 'closed'; x.act = act; if (act === 'Suspended') S.status[x.about] = 'suspended'; if (act === 'Warned') this.tell(x.about, 'sent you a warning about your messages. Please read the rules.', ['help']); this.tell(x.by.split(':')[0], `checked your report about ${PR[x.about].first}. Thank you.`, ['notifs'], x.by); this.log(`${act === 'Closed' ? 'Closed the report about' : act} ${PR[x.about].name}`); },
      reply(id, text) { const x = S.adm.tickets.find(q => q.id === id); x.status = 'closed'; x.reply = text; this.tell(x.by.split(':')[0], `replied: ${text}`, ['notifs'], x.by); this.log(`Replied to ${MEM[x.by].name}`); },
      announce(title, text, to) { S.adm.news.unshift({ id: uid(), title, text, to, t: now() }); ACCOUNTS.filter(a => to === 'Everyone' || (to === 'Premium members') === !!S.prem[a]).forEach(a => this.tell(a, `${title}. ${text}`)); this.log(`Announced “${title}” to ${to.toLowerCase()}`); },
      premium(id, on) { S.prem[id] = on; this.log(`${on ? 'Gave' : 'Removed'} Premium for ${PR[id].name}`); }
    },
    // ---- the families nobody is playing answer by themselves, so the mockup feels alive ----
    playable: ACCOUNTS,
    simAccept(it) { if (this.playable.includes(it.to)) return; setTimeout(() => { const i = S.interests.find(x => x.id === it.id); if (!i || i.status !== 'pending') return; const who = MEM[it.to + (this.solo(it.to) || parseInt(it.to.slice(2)) % 2 ? ':self' : ':mother')]; this.answer(who, it.id, true); }, 7000); },
    simReply(me, b, room, m) {
      if (this.playable.includes(b)) return;
      const cnt = S.msgs.filter(x => x.k === m.k && x.from === b).length, who = MEM[b + ':' + (room === 'us' || this.solo(b) ? 'self' : room === 'elders' ? (cnt % 2 ? 'father' : 'mother') : ['self', 'mother', 'self', 'father'][cnt % 4])];
      const self = ['Thanks for writing! Give me a minute, I am just out of a meeting.', 'That sounds good. What does a normal Sunday look like for you?', 'I would like that. Shall we talk this weekend?'], par = ['Namaste. Very nice to hear from you. How is everyone at home?', 'We will discuss at home and tell you by evening.', 'Please share the birth details, we would like to match the kundali also.'];
      setTimeout(() => { this.typing[m.k + room] = { by: who.id }; this.ping(); }, 1100);
      setTimeout(() => {
        delete this.typing[m.k + room]; S.msgs.filter(x => x.k === m.k && x.room === room && x.from === me.pid).forEach(x => { if (!x.read.includes(who.id)) x.read.push(who.id); });
        if (m.kind === 'meet') { const mt = S.meets.find(x => x.id === m.mid); mt.status = 'ok'; mt.rby = who.id; }
        const text = m.kind === 'meet' ? 'That time works for us. See you then.' : (who.rel === 'Self' ? self : par)[cnt % 3];
        S.msgs.push({ id: uid(), k: m.k, from: b, by: who.id, to: me.pid, room, kind: 'text', text, t: now(), read: [who.id] });
        note(S, me.pid, room, who.id, `wrote: ${text.slice(0, 60)}`, ['chat', b, room]); this.save({ by: who.id, text: `wrote to ${PR[me.pid].first}’s family` });
      }, 3400);
    }
  };
  window.addEventListener('storage', e => {
    if (e.key === TKEY && e.newValue) { const { k, by } = JSON.parse(e.newValue), T0 = Store.typing; clearTimeout((T0[k] || {}).h); T0[k] = { by, h: setTimeout(() => { delete T0[k]; Store.ping(); }, 2600) }; return Store.ping(); }
    if (e.key === KEY && e.newValue) { try { S = JSON.parse(e.newValue); subs.forEach(f => f()); } catch (x) { } } });

  // ---- shared helpers ----
  window.fmtH = h => `${Math.floor(h / 12)}′ ${h % 12}″`;
  window.ago = (t) => { const m = Math.max(0, (Date.now() - t) / MIN), hi = window.LG === 'hi'; if (m < 1) return hi ? 'अभी' : 'now'; if (m < 60) return Math.floor(m) + (hi ? ' मिनट पहले' : ' min ago'); if (m < 1440) return Math.floor(m / 60) + (hi ? ' घंटे पहले' : ' h ago'); const d = Math.floor(m / 1440); return d === 1 ? (hi ? 'कल' : 'yesterday') : d + (hi ? ' दिन पहले' : ' days ago'); };
  window.clock = (t) => new Date(t).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  window.seenTxt = p => p.seen < 10 ? T('Online now', 'अभी ऑनलाइन') : T('Active ', 'सक्रिय: ') + ago(Date.now() - p.seen * MIN);
  window.KOOT = [['Varna', 'वर्ण', 1, 'Values and work'], ['Vashya', 'वश्य', 2, 'Mutual attraction'], ['Tara', 'तारा', 3, 'Health and fortune'], ['Yoni', 'योनि', 4, 'Physical harmony'], ['Graha Maitri', 'ग्रह मैत्री', 5, 'Friendship of minds'], ['Gana', 'गण', 6, 'Temperament'], ['Bhakoot', 'भकूट', 7, 'Family and prosperity'], ['Nadi', 'नाड़ी', 8, 'Health of children']];
  window.guna = (a, b) => { // sample scores for the mockup, not an astrological calculation
    let h = 7; for (const ch of pk(a, b)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const parts = KOOT.map((k, i) => { h = (h * 1103515245 + 12345) >>> 0; const r = (h >>> 16) % 10; const v = k[2] >= 7 ? (r < 7 ? k[2] : 0) : Math.round(k[2] * (r < 5 ? 1 : r < 8 ? .6 : .3)); return { ...k, en: k[0], hi: k[1], max: k[2], about: k[3], v }; });
    return { parts, total: parts.reduce((s, p) => s + p.v, 0) };
  };
})();
