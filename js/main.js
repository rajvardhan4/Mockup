/* One page shows one screen: the website, the iPhone app or the Android app. All of them read the same Store. */
(function () {
  const VIEW = document.body.dataset.view, Q = new URLSearchParams(location.search), EMBED = Q.has('embed'), WEB = VIEW === 'web';
  const PHONES = [
    ['ip17p', 'iPhone 17 Pro', 402, 874, 'ios', 'island', 56], ['ip17m', 'iPhone 17 Pro Max', 440, 956, 'ios', 'island', 58], ['ipair', 'iPhone Air', 420, 912, 'ios', 'island', 58], ['ip16e', 'iPhone 16e', 390, 844, 'ios', 'notch', 48], ['ipse', 'iPhone SE', 375, 667, 'ios', 'button', 0],
    ['s25u', 'Galaxy S25 Ultra', 412, 891, 'android', 'hole', 14], ['s25', 'Galaxy S25', 360, 780, 'android', 'hole', 38], ['px10', 'Pixel 10', 412, 923, 'android', 'hole', 46], ['op13', 'OnePlus 13', 412, 919, 'android', 'hole', 44], ['rn14', 'Redmi Note 14', 393, 873, 'android', 'hole', 34]
  ].filter(p => p[4] === VIEW);
  let phone = PHONES[0];
  const narrow = () => innerWidth < 760, bare = () => !WEB && !EMBED && innerWidth <= 480; // on a real phone the app fills the screen
  const c = window.DEV = { kind: WEB && !narrow() ? 'web' : 'app', who: null, stack: [['home']], f: {}, ui: {}, cmp: [], sheet: null, scroll: {}, seen: new Set(), get route() { return this.stack[this.stack.length - 1]; } };
  const KEEP = 'sambandh-session-' + VIEW, langOf = m => (Store.s.langs || {})[m.id] || 'en';
  const S = document.getElementById('shell');

  /* ---------- frames ---------- */
  const counts = me => ({ un: Store.unread(me).length, nn: Store.notifs(me).filter(x => !x.read.includes(me.id)).length, wait: Store.s.interests.filter(i => i.to === me.pid && i.status === 'pending' && !Store.blocked(me.pid, i.from)).length });
  const bell = n => `<button class="ib bell" data-a="go" data-v="notifs" aria-label="${T('Notifications', 'सूचनाएँ')}">${ic('bell')}${n ? `<i class="cnt">${n}</i>` : ''}</button>`;
  const whoSel = () => `<select id="who" aria-label="Logged in as">${ACCOUNTS.map(a => `<optgroup label="${PR[a].first}${Store.solo(a) ? ', no parents’ login' : '’s family'}">${Store.fam(a).map(x => `<option value="${x.id}" ${x.id === c.who ? 'selected' : ''}>${x.first}, ${x.rel === 'Self' ? 'Self' : `${poss(PR[a].first)} ${relWord(x.rel)}`}</option>`).join('')}</optgroup>`).join('')}<option value="" ${c.who ? '' : 'selected'}>Logged out</option></select>`;
  function chromeWeb(h) {
    const me = meOf(c), n = counts(me), r = c.route[0];
    const N = [['home', T('Home', 'होम'), 'home'], ['matches', T('Matches', 'रिश्ते'), 'users'], ['interests', T('Interests', 'इंटरेस्ट'), 'heart', n.wait], ['chats', T('Messages', 'संदेश'), 'chat', n.un], ['search', T('Search', 'खोजें'), 'search'], ['kundali', T('Kundali', 'कुंडली'), 'kundali'], ...(on('meet') ? [['meets', T('Meetings', 'मुलाक़ात'), 'cal']] : []), ['family', T('Family', 'परिवार'), 'shield'], ['plan', T('Premium', 'प्रीमियम'), 'crown'], ['settings', T('Settings', 'सेटिंग'), 'gear'], ['help', T('Help', 'मदद'), 'help']];
    const act = k => r === k || (k === 'chats' && r === 'chat') || (k === 'search' && r === 'results') || (k === 'kundali' && r === 'kres') || (k === 'matches' && /profile|compare/.test(r)) ? 'on' : '';
    return `<div class="wrap"><aside class="side"><button class="lg" data-a="go" data-v="home">${logo(38)}<b>Mahesh Milan</b></button><nav aria-label="Main">${N.map(n => `<button class="${act(n[0])}" data-a="go" data-v="${n[0]}">${ic(n[2])}<span>${n[1]}</span>${n[3] ? `<i class="cnt">${n[3]}</i>` : ''}</button>`).join('')}</nav>
      ${EMBED ? '' : `<div class="prev"><small>Preview: logged in as</small>${whoSel()}<a href="index.html">${ic('back')}<span>All previews</span></a></div>`}</aside>
      <div class="col"><header class="hdr"><div class="qs">${ic('search')}<input data-m="top" data-enter="topfind" value="${esc(c.f.top || '')}" placeholder="${T('Search by Profile ID or name', 'आईडी या नाम से खोजें')}" aria-label="${T('Search by Profile ID or name', 'आईडी या नाम से खोजें')}" autocomplete="off"></div><span class="gap"></span>
      ${btn(c.lang === 'en' ? 'हिंदी' : 'English', 'lang', c.lang === 'en' ? 'hi' : 'en', 'quiet')}${bell(n.nn)}<button class="acc" data-a="go" data-v="menu">${mface(me, 40)}<span><b>${me.first}</b><small>${me.rel === 'Self' ? T('Self', 'स्वयं') : T(`${poss(PR[me.pid].first)} ${relWord(me.rel)}`, hiOf(me))}</small></span></button></header>
      <div class="scr" data-s="${key()}"><main class="pg p-${r}">${h}</main>${/^chat/.test(r) ? '' : foot()}</div></div></div>${cmpBar()}`;
  }
  const foot = () => `<footer class="ft"><div class="lg">${logo(28)}<b>Mahesh Milan</b></div><div>${CATS.map((x, i) => `<button class="lk" data-a="cat" data-v="${i}">${T(x[0], x[1])}</button>`).join('')}</div><div>${[['stories', T('Success stories', 'सफल रिश्ते')], ['plan', T('Premium', 'प्रीमियम')], ['help', T('Help', 'मदद')], ['settings', T('Settings', 'सेटिंग')]].map(x => `<button class="lk" data-a="go" data-v="${x[0]}">${x[1]}</button>`).join('')}</div><p>${T('For marriage only. We never call to ask for money. Report anyone who does.', 'सिर्फ़ विवाह के लिए। हम कभी पैसे के लिए फ़ोन नहीं करते। कोई करे तो शिकायत करें।')}</p></footer>`;
  function chromeApp(h) {
    const me = meOf(c), n = counts(me), r = c.route[0], root = ['home', 'matches', 'chats', 'interests', 'menu'].includes(r);
    if (r === 'chat') return `<div class="full">${h}</div>`;
    const tabs = [['home', T('Home', 'होम'), 'home'], ['matches', T('Matches', 'रिश्ते'), 'users'], ['interests', T('Interests', 'इंटरेस्ट'), 'heart', n.wait], ['chats', T('Chats', 'चैट'), 'chat', n.un], ['menu', T('Me', 'मैं'), 'user']];
    return `<header class="atop">${root ? `<span class="lg">${logo(32)}<b>Mahesh Milan</b></span>` : ib('back', T('Back', 'वापस'), 'back')}<span class="gap"></span>${ib('search', T('Search', 'खोजें'), 'go', 'search')}${bell(n.nn)}</header>
      <div class="scr" data-s="${key()}"><main class="pg p-${r}">${h}</main></div>${cmpBar()}<nav class="tabs3" aria-label="Main">${tabs.map(n => `<button class="${r === n[0] ? 'on' : ''}" data-a="go" data-v="${n[0]}">${ic(n[2])}<span>${n[1]}</span>${n[3] ? `<i class="cnt">${n[3]}</i>` : ''}</button>`).join('')}</nav>`;
  }
  const cmpBar = () => on('compare') && c.cmp.length && c.route[0] !== 'compare' ? `<div class="cmpb">${c.cmp.map(i => pface(c, PR[i], 34)).join('')}<span>${T(`${c.cmp.length} to compare`, `${c.cmp.length} तुलना में`)}</span>${btn(T('Compare', 'तुलना करें'), 'go', 'compare', 'pri')}</div>` : '';
  const key = () => c.route.join('/') + (c.route[0] === 'matches' ? (c.ui.cat != null ? 'c' + c.ui.cat : c.ui.list || '') : c.route[0] === 'interests' ? c.ui.itab || '' : '');

  /* ---------- render ---------- */
  function render() {
    if (c.who && !Store.live(MEM[c.who].pid)) { c.who = null; c.stack = [['home']]; c.sheet = null; setTimeout(() => toast(c, T('Our team has suspended this profile', 'हमारी टीम ने यह प्रोफ़ाइल बंद किया है')), 50); }
    if (c.who && !Store.fam(MEM[c.who].pid).some(m => m.id === c.who)) { const n = PR[MEM[c.who].pid].first; c.who = null; c.stack = [['home']]; c.sheet = null; setTimeout(() => toast(c, T(`${n} now uses this profile alone, so this login is closed`, `${n} अब यह प्रोफ़ाइल अकेले चलाते हैं, इसलिए यह लॉगिन बंद है`)), 50); }
    const alone = ACCOUNTS.map(a => Store.solo(a)).join(); if (c.alone !== alone) { c.alone = alone; side(); }
    const me = c.who && MEM[c.who]; window.VIEWER = me ? me.pid : null; c.lang = me ? langOf(me) : c.lang || 'en'; LG = c.lang;
    const dv = c.el.querySelector('.dv'), act = dv.contains(document.activeElement) ? document.activeElement : null, fm = act && act.dataset.m, ss = fm && act.selectionStart, se = fm && act.selectionEnd;
    dv.querySelectorAll('[data-s]').forEach(x => { c.scroll[x.dataset.s] = { t: x.scrollTop, l: x.scrollLeft, end: x.scrollHeight - x.scrollTop - x.clientHeight < 60 }; });
    let h; if (!me) h = `<div class="scr" data-s="auth">${c.route[0] === 'register' ? Screens.register(c) : Screens.login(c)}</div>`;
    else { const v = Screens[c.route[0]] || Screens.home; h = (c.kind === 'web' ? chromeWeb : chromeApp)(v(c)); }
    const sk = key(), fresh = c.last !== sk + c.who, shn = c.sheet && c.lastSheet !== c.sheet; c.last = sk + c.who; c.lastSheet = c.sheet;
    dv.className = `dv ${c.kind} ${WEB ? '' : VIEW} ${fresh ? 'enter' : ''} ${shn ? 'shin' : ''}`; dv.lang = c.lang;
    dv.innerHTML = h + (me ? sheet(c) : '');
    dv.querySelectorAll('[data-s]').forEach(x => { const s = c.scroll[x.dataset.s]; if (x.dataset.bottom && (!s || s.end || fresh)) x.scrollTop = 1e6; else if (s && !(fresh && x.classList.contains('scr') && !c.isBack)) { x.scrollTop = s.t; x.scrollLeft = s.l; } }); c.isBack = 0;
    if (fm) { const n = dv.querySelector(`[data-m="${CSS.escape(fm)}"]`); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(ss, se); } catch (e) { } } }
    if (shn) { const s = dv.querySelector('.sheet .ib'); s && s.focus({ preventScroll: true }); }
    if (!EMBED) try { sessionStorage.setItem(KEEP, JSON.stringify({ who: c.who, stack: c.stack, phone: phone && phone[0] })); } catch (e) { }
    if (me) {
      if (c.route[0] === 'chat' && !document.hidden) Store.read(me, c.route[1], c.ui.room || 'all');
      Store.notifs(me).forEach(x => { if (!c.seen.has(x.id)) { c.seen.add(x.id); const inThat = c.route[0] === 'chat' && x.route[0] === 'chat' && x.route[1] === c.route[1]; if (Date.now() - x.t < 4000 && c.booted && !inThat) banner(c, x, me); } }); c.booted = 1;
    }
  }
  let q = 0; const all = () => { if (q) return; q = 1; setTimeout(() => { q = 0; render(); }, 0); };
  Store.on(all); document.addEventListener('visibilitychange', () => { if (!document.hidden) all(); });
  function toast(c, t) { const b = c.el.querySelector('.tst'); b.textContent = t; b.classList.add('on'); clearTimeout(c.th); c.th = setTimeout(() => b.classList.remove('on'), 3200); }
  function banner(c, x, me) { const b = c.el.querySelector('.bnr'); b.className = 'bnr on dv'; b.innerHTML = `<button data-a="notif" data-v="${x.id}">${mface(MEM[x.by], 40)}<span><b>${byline(x.by, me)}</b><br>${esc(x.text)}</span></button>`; clearTimeout(c.bh); c.bh = setTimeout(() => b.classList.remove('on'), 5000); }

  /* ---------- actions ---------- */
  const go = (c, ...r) => { c.sheet = null; if (['home', 'matches', 'chats', 'interests', 'menu'].includes(r[0])) c.stack = [[r[0]]]; else if (c.route.join() !== r.join()) c.stack.push(r); render(c); };
  const may = (c, k, what) => { const me = meOf(c); if (me.rel === 'Self' || Store.s.set[me.pid][k]) return true; c.sheet = null; render(c); toast(c, T(`${PR[me.pid].first} has switched off ${what[0]} for the family`, `${PR[me.pid].first} ने परिवार के लिए यह बंद रखा है: ${what[1]}`)); return false; };
  const setS = (k, id, v) => { (Store.s[k] || (Store.s[k] = {}))[id] = v; Store.save(); };
  /* Photo upload: choose a file, cut it to a square around the upper middle, shrink it, keep it. Drawing it again also drops the phone's location data. */
  const BADPIC = { type: () => T('Please choose a JPG, PNG or WebP photo', 'JPG, PNG या WebP फ़ोटो चुनें'), size: () => T('This photo is too big. Choose one under 15 MB.', 'फ़ोटो बहुत बड़ी है। 15 MB से छोटी चुनें।'), small: () => T('This photo is too small. Choose a clearer one.', 'फ़ोटो बहुत छोटी है। साफ़ फ़ोटो चुनें।') };
  const square = f => new Promise((ok, no) => {
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return no('type'); if (f.size > 15e6) return no('size');
    const u = URL.createObjectURL(f), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); no('type'); };
    im.onload = () => { const w = im.naturalWidth, h = im.naturalHeight, s = Math.min(w, h), n = Math.min(640, s), cv = document.createElement('canvas'); URL.revokeObjectURL(u); if (s < 160) return no('small'); cv.width = cv.height = n; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, n, n); g.drawImage(im, (w - s) / 2, (h - s) * .15, s, s, 0, 0, n, n); ok(cv.toDataURL('image/jpeg', .82)); }; im.src = u;
  });
  const pick = (c, many, done) => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/jpeg,image/png,image/webp'; i.multiple = many; i.onchange = async () => { const l = []; for (const f of i.files) try { l.push(await square(f)); } catch (e) { toast(c, (BADPIC[e] || BADPIC.type)()); } if (l.length) done(l); }; i.click(); };
  const save = (c, l, own) => { const me = meOf(c); if (!me) return; const ok = l.map(x => Store.addPic(me, x, own)).filter(Boolean).length; toast(c, ok === l.length ? T('Photo added. Your family sees it now, others after our check.', 'फ़ोटो जुड़ गई। परिवार को अभी, बाकी को जाँच के बाद दिखेगी।') : T('This browser has no space left for photos', 'इस ब्राउज़र में फ़ोटो की जगह नहीं बची')); };
  const A = {
    noop() { }, demo(c, v) { c.sheet = null; render(c); toast(c, v); }, close(c) { c.sheet = null; render(c); }, sheet(c, v) { c.sheet = v; render(c); },
    lwho(c, v) { c.f.lwho = v; render(c); }, login(c) { const id = (c.f.lid || '').toUpperCase(); if (!ACCOUNTS.includes(id)) return toast(c, T('Use SB1042, SB2087 or SB1105 in this mockup', 'इस नमूने में SB1042, SB2087 या SB1105 डालें')); if (!c.f.lwho || MEM[c.f.lwho].pid !== id) return toast(c, T('Choose who you are', 'बताएँ आप कौन हैं')); if (!Store.live(id)) return toast(c, T('This profile is suspended. Please call the helpline.', 'यह प्रोफ़ाइल बंद है। हेल्पलाइन पर फ़ोन करें।')); login(c, c.f.lwho); }, lang0(c, v) { c.lang = v; render(c); },
    reg(c) { c.stack = [['register']]; c.ui.step = 1; render(c); }, tologin(c) { c.stack = [['home']]; render(c); }, step(c, v) { c.ui.step = +v; render(c); },
    bio(c) { c.ui.reading = 1; render(c); setTimeout(() => { c.ui.reading = 0; c.f.r = { for: 'Daughter', name: 'Ananya Kabra', dob: '17 Nov 2001', phone: '90000 10420', city: 'Indore', edu: 'B.Des, Interaction Design', job: 'Product Designer', gotra: 'Vatsa' }; c.ui.step = 2; render(c); toast(c, T('Biodata read. Please check each field.', 'बायोडाटा पढ़ लिया। हर जानकारी जाँचें।')); }, 1600); },
    regsolo(c, v) { c.f.r.solo = v === '1'; render(c); }, regpic(c) { pick(c, false, l => { c.f.r.pic = l[0]; render(c); }); },
    regdone(c) { const r = c.f.r || {}; Store.setSolo(MEM['SB1042:self'], !!r.solo); login(c, r.solo || r.for === 'Myself' ? 'SB1042:self' : 'SB1042:mother'); if (r.pic) Store.addPic(meOf(c), r.pic); },
    solo(c, v) { const me = meOf(c), o = v === '1'; if (me.rel !== 'Self' || o === Store.solo(me.pid)) return; Store.setSolo(me, o); toast(c, o ? T('Only you use this profile now', 'अब यह प्रोफ़ाइल सिर्फ़ आप चलाएँगे') : T('Family logins are open again', 'परिवार के लॉगिन फिर चालू हैं')); },
    seepic(c, v) { c.ui.see = v; render(c); },
    mypic(c) { const me = meOf(c); if (me.rel === 'Self') return go(c, 'photos'); pick(c, false, l => save(c, l, true)); }, logout(c) { c.who = null; c.sheet = null; c.stack = [['home']]; c.f = {}; render(c); side(); },
    go(c, v) { go(c, v); }, back(c) { if (c.stack.length > 1) c.stack.pop(); else c.stack = [[c.route[0] === 'chat' ? 'chats' : 'home']]; c.sheet = null; render(c); },
    open(c, v) { const me = meOf(c); if (v !== me.pid) Store.visit(me, v); go(c, 'profile', v); }, list(c, v) { c.ui.list = v; c.ui.cat = null; go(c, 'matches'); }, cat(c, v) { c.ui.cat = +v; go(c, 'matches'); }, itab(c, v) { c.ui.itab = v; go(c, 'interests'); },
    interest(c, v) { if (!may(c, 'parentsSend', ['sending interests', 'रिश्ता भेजना'])) return; c.f.imsg = ''; c.sheet = 'interest:' + v; render(c); },
    dointerest(c, v) { c.sheet = null; if (Store.interest(meOf(c).pid, v)) return render(c); Store.sendInterest(meOf(c), v, prem(c) ? c.f.imsg : ''); toast(c, T(`Interest sent to ${famOf(PR[v])}`, 'रिश्ता भेज दिया')); },
    accept(c, v) { if (!may(c, 'parentsAccept', ['answering interests', 'जवाब देना'])) return; const r = Store.answer(meOf(c), v, true); toast(c, r === 'wait' ? T(`Noted. ${PR[meOf(c).pid].first} will get a message to confirm.`, `ठीक है। ${PR[meOf(c).pid].first} से पक्की हाँ पूछी जाएगी।`) : T('Accepted. You can chat now.', 'स्वीकार किया। अब बात कर सकते हैं।')); },
    decline(c, v) { if (!may(c, 'parentsAccept', ['answering interests', 'जवाब देना'])) return; Store.answer(meOf(c), v, false); toast(c, T('Declined politely', 'विनम्रता से मना किया')); },
    remind(c, v) { Store.remind(meOf(c), v); toast(c, T('Reminder sent', 'याद दिला दिया')); }, cancel(c, v) { Store.cancelInterest(meOf(c), v); toast(c, T('Interest taken back', 'वापस ले लिया')); },
    mark(c, v) { const [k, id] = v.split(':'); c.sheet = null; const o = Store.mark(meOf(c), id, k); toast(c, { fav: o ? T('Added to favourites', 'मनपसंद में रखा') : T('Removed from favourites', 'मनपसंद से हटाया'), short: o ? Store.solo(meOf(c).pid) ? T('Shortlisted', 'चुन लिया') : T('Shortlisted for the whole family', 'पूरे परिवार की सूची में रखा') : T('Removed from shortlist', 'सूची से हटाया'), ignore: o ? T('Moved to Ignored', 'छोड़े हुए में रखा') : T('Back in your matches', 'वापस आ गया'), block: o ? T('Blocked', 'ब्लॉक किया') : T('Unblocked', 'अनब्लॉक किया') }[k]); if (k === 'block' && o) go(c, 'matches'); },
    cmp(c, v) { const i = c.cmp.indexOf(v); if (i >= 0) c.cmp.splice(i, 1); else if (c.cmp.length >= 3) return toast(c, T('Three profiles at most', 'ज़्यादा से ज़्यादा तीन')); else c.cmp.push(v); render(c); },
    donote(c, v) { const t = (c.f.note || '').trim(); if (!t) return toast(c, T('Write something first', 'पहले कुछ लिखें')); c.f.note = ''; Store.addNote(meOf(c), v, t); toast(c, T('Note saved', 'नोट रख लिया')); },
    doreport(c, v) { c.sheet = null; const [about, reason] = v.split('|'); Store.s.adm.reports.unshift({ id: Store.uid(), about, by: c.who, reason, note: '', t: Date.now(), status: 'open' }); Store.save({ by: c.who, text: 'reported a profile' }); toast(c, T('Reported. We will check it.', 'शिकायत मिल गई। हम जाँच करेंगे।')); }, docontact(c, v) { if (!may(c, 'parentsContact', ['contact numbers', 'नंबर देखना'])) return; Store.contact(meOf(c), v); },
    askphoto(c, v) { Store.s.photoReq[meOf(c).pid + v] = 1; Store.save({ by: c.who, text: `asked ${PR[v].name} for a photo` }); toast(c, T('Photo request sent', 'फ़ोटो माँग ली')); },
    vote(c, v) { const [id, k] = v.split(':'); Store.vote(meOf(c), id, k); },
    chat(c, v) { c.ui.room = c.ui.room || 'all'; const u = Store.unread(meOf(c), v); if (u.length && c.route[1] !== v) c.ui.room = u[u.length - 1].room; go(c, 'chat', v); }, room(c, v) { c.ui.room = v; c.last = ''; render(c); },
    send(c, v) { const [id, r] = v.split(':'), k = `draft.${id}${r}`, t = (get(c.f, k) || '').trim(); if (!t) return; put(c.f, k, ''); const i = c.el.querySelector(`[data-m="${k}"]`); if (i) i.value = ''; c.scroll[`msgs:${id}:${r}`] = null; Store.send(meOf(c), id, r, t); },
    voice(c, v) { const [id, r] = v.split(':'), me = meOf(c), done = () => { if (!c.ui.rec) return; clearTimeout(c.ui.rec); c.ui.rec = 0; Store.send(me, id, r, me.rel === 'Self' ? 'Hey, stuck in traffic. Can we talk after nine?' : 'Namaste ji. We spoke at home, everyone is happy. Please tell us a good day to talk.', { kind: 'voice' }); }; if (c.ui.rec) return done(); c.ui.rec = setTimeout(done, 3500); render(c); toast(c, T('Recording… (sample voice note)', 'रिकॉर्ड हो रहा है… (नमूना)')); },
    speak(c, v) { if (!window.speechSynthesis) return toast(c, T('This browser cannot read aloud', 'यह ब्राउज़र बोल नहीं सकता')); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(v); u.lang = /[ऀ-ॿ]/.test(v) ? 'hi-IN' : 'en-IN'; u.rate = .92; speechSynthesis.speak(u); toast(c, T('Reading aloud', 'सुनाया जा रहा है')); },
    fill(c, v) { const i = v.indexOf('|'); put(c.f, v.slice(0, i), v.slice(i + 1)); render(c); const n = c.el.querySelector(`[data-m="${CSS.escape(v.slice(0, i))}"]`); n && n.focus(); },
    domeet(c, v) { const [id, r] = v.split(':'); const m = c.f.mt; c.sheet = null; c.f.mt = null; Store.meet(meOf(c), id, r || 'all', m); toast(c, T('Sent. They will confirm.', 'भेज दिया। वे पक्का करेंगे।')); }, meetok(c, v) { Store.meetAnswer(meOf(c), v, 'ok'); toast(c, T('Confirmed', 'पक्का हो गया')); }, meetno(c, v) { Store.meetAnswer(meOf(c), v, 'change'); toast(c, T('We asked them for another time', 'दूसरा समय माँगा')); },
    multi(c, v) { const i = v.indexOf('|'), k = v.slice(0, i), o = v.slice(i + 1), l = get(c.f, k) || []; put(c.f, k, l.includes(o) ? l.filter(x => x !== o) : [...l, o]); render(c); },
    find(c) { go(c, 'results'); }, qclear(c) { c.f.q = null; render(c); }, topfind(c) { const t = (c.f.top || '').trim(); if (!t) return; const p = PR[t.toUpperCase()]; c.f.top = ''; if (p) return A.open(c, p.id); c.f.q = { text: t }; go(c, 'results'); },
    savesearch(c) { const q0 = c.f.q || {}, n = [q0.text, ...(q0.edu || []), q0.state, q0.diet, q0.marital, q0.a1 && q0.a1 != 18 ? `${q0.a1} to ${q0.a2}` : ''].filter(Boolean).join(', ') || 'My search'; Store.s.saved[meOf(c).pid].push({ id: Store.uid(), name: n, q: JSON.parse(JSON.stringify(q0)) }); Store.save({ by: c.who, text: `saved the search “${n}”` }); toast(c, T('Search saved', 'खोज सहेज ली')); }, runsaved(c, v) { c.f.q = JSON.parse(JSON.stringify(Store.s.saved[meOf(c).pid].find(s => s.id === v).q)); go(c, 'results'); }, delsaved(c, v) { const s = Store.s.saved; s[meOf(c).pid] = s[meOf(c).pid].filter(x => x.id !== v); Store.save(); },
    kres(c, v) { go(c, 'kres', v); }, kmatch(c) { const k = c.f.k || {}; if (!k.name || !k.date || !k.time || !k.place) return toast(c, T('Fill name, date, time and place', 'नाम, तारीख़, समय और स्थान भरें')); const id = 'x' + k.name + k.date + k.time; if (!Store.s.kund[meOf(c).pid].some(x => x.id === id)) Store.s.kund[meOf(c).pid].push({ id, name: k.name }); c.f.k = {}; Store.save({ by: c.who, text: `matched kundali with ${k.name}` }); go(c, 'kres', id); },
    crt(c, v) { c.f.cr[v] = !c.f.cr[v]; render(c); }, savecrit(c) { const r = c.f.cr;['a1', 'a2', 'h1', 'h2', 'inc'].forEach(k => r[k] = +r[k]); if (r.a1 > r.a2 || r.h1 > r.h2) return toast(c, T('“From” must be smaller than “to”', '“से” छोटा होना चाहिए')); Store.s.crit[meOf(c).pid] = r; c.f.cr = null; Store.save({ by: c.who, text: 'changed the partner criteria' }); toast(c, T('Saved. Matches are updated.', 'सहेज लिया। रिश्ते बदल गए।')); },
    saveed(c, v) { const p = meOf(c).pid, e = Store.s.edits[p] || (Store.s.edits[p] = {}); if (v === 'about') { if (!(c.f.ed.about || '').trim()) return toast(c, T('Write something first', 'पहले कुछ लिखें')); e.about = c.f.ed.about; } else if (v === 'contact' && !(c.f.ed.Mobile || '').trim()) return toast(c, T('Enter the mobile number', 'मोबाइल नंबर डालें')); else if (v === 'social' && !(c.f.ed.LinkedIn || c.f.ed.Instagram)) return toast(c, T('Add at least one profile', 'कम से कम एक जोड़ें')); else e[v] = 1; Store.save({ by: c.who, text: 'updated the profile' }); toast(c, T('Saved', 'सहेज लिया')); },
    aiabout(c) { const p = PR[meOf(c).pid]; c.f.ed.about = `I am a ${p.job.toLowerCase()} living in ${p.city}. My family is from ${p.native}. On weekends you will find me with ${p.hobbies[0].toLowerCase()} or ${p.hobbies[1].toLowerCase()}. I value honesty, humour and time with both families.`; render(c); toast(c, T('Draft written. Change anything you like.', 'लिख दिया। जो चाहें बदलें।')); },
    pdef(c, v) { const p = meOf(c).pid; Store.s.main[p] = v; Store.save({ by: c.who, text: 'changed the main photo' }); }, padd(c) { const left = 10 - Store.s.pics[meOf(c).pid].length; pick(c, true, l => save(c, l.slice(0, left))); }, pdel(c, v) { Store.delPic(meOf(c), v); toast(c, T('Photo removed', 'फ़ोटो हटा दी')); },
    tog(c, v) { const s = Store.s.set[meOf(c).pid]; s[v] = !s[v]; Store.save({ by: c.who, text: 'changed a setting' }); }, set(c, v) { const [k, o] = v.split('|'); Store.s.set[meOf(c).pid][k] = o; Store.save({ by: c.who, text: 'changed a setting' }); },
    lang(c, v) { setS('langs', c.who, v); },
    doinvite(c) { if (!get(c.f, 'inv.phone')) return toast(c, T('Enter the mobile number', 'मोबाइल नंबर डालें')); c.sheet = null; c.f.inv = null; render(c); toast(c, T('Invite sent (sample)', 'न्योता भेजा (नमूना)')); }, plan(c, v) { Store.s.prem[meOf(c).pid] = v === '1'; if (v === '1') Store.s.adm.pays.unshift({ id: Store.uid(), pid: meOf(c).pid, by: c.who, how: 'UPI', t: Date.now(), status: 'paid', amt: Store.s.adm.price }); Store.save({ by: c.who, text: v === '1' ? 'switched to Premium' : 'switched to the free version' }); },
    feedback(c) { if (!get(c.f, 'fb.t')) return toast(c, T('Write your message first', 'पहले संदेश लिखें')); Store.s.adm.tickets.unshift({ id: Store.uid(), by: c.who, kind: get(c.f, 'fb.k') || 'Feedback', text: c.f.fb.t, t: Date.now(), status: 'open', reply: '' }); c.f.fb = null; Store.save({ by: c.who, text: 'wrote to the help team' }); toast(c, T('Thank you. We reply by email.', 'धन्यवाद। हम ईमेल से जवाब देंगे।')); }, story(c) { const s = c.f.st || {}; if (!s.a || !s.c) return toast(c, T('Add your names and the story', 'नाम और कहानी लिखें')); Store.s.stories.unshift([s.a, s.b || '', s.c, 'new']); c.f.st = null; Store.save({ by: c.who, text: 'shared a success story' }); toast(c, T('Story sent. It appears after our team reads it.', 'कहानी भेज दी। हमारी टीम पढ़कर छापेगी।')); },
    notif(c, v) { const x = Store.s.notifs.find(n => n.id === v), me = meOf(c); c.el.querySelector('.bnr').classList.remove('on'); if (!x) return; if (!x.read.includes(me.id)) { x.read.push(me.id); Store.save(); } if (x.route[0] === 'chat') { c.ui.room = x.route[2] || 'all'; go(c, 'chat', x.route[1]); } else if (x.route[0] === 'profile') A.open(c, x.route[1]); else go(c, ...x.route); }
  };
  function login(c, id) { c.who = id; c.stack = [['home']]; c.f = {}; c.ui = {}; c.sheet = null; c.cmp = []; c.scroll = {}; c.seen = new Set(); c.booted = 0; render(); side(); }

  /* ---------- page: the website fills the window; an app sits in a phone with a small card beside it ---------- */
  const HOST = '<div class="dv"></div><div class="bnr"></div><div class="tst" role="status"></div>';
  const SIG = '<svg viewBox="0 0 60 14" width="60" height="14" aria-hidden="true"><g fill="currentColor"><rect x="0" y="9" width="3" height="4" rx="1"/><rect x="5" y="6.500" width="3" height="6.500" rx="1"/><rect x="10" y="4" width="3" height="9" rx="1"/><rect x="15" y="1.500" width="3" height="11.500" rx="1"/><path d="M29 12.500 22.500 6a9.200 9.200 0 0 1 13 0Z"/><rect x="41" y="2" width="14" height="9.500" rx="2.500"/><rect x="56" y="5" width="2" height="4" rx="1"/></g></svg>';
  function shell() {
    if (WEB || bare()) S.innerHTML = `<div class="host" id="host">${HOST}</div>`;
    else {
      const [, , w, h, os, cut, rad] = phone;
      S.innerHTML = `<div class="pst ${os} ${EMBED ? 'emb' : ''}">${EMBED ? '' : '<div class="pcard" id="side"></div>'}<div class="fit"><div class="pho ${os} ${cut}" style="--w:${w}px;--h:${h}px;--r:${rad}px"><i class="k1"></i><i class="k2"></i><div class="host" id="host"><div class="sb"><span>9:41</span><i class="cut"></i><span class="sig">${SIG}</span></div>${HOST}<div class="nb"></div></div></div></div></div>`;
    }
    c.el = document.getElementById('host'); c.last = ''; side(); fit(); render();
  }
  function side() {
    const e = document.getElementById('side'); if (!e) return; const ios = VIEW === 'ios';
    e.innerHTML = `<div class="lg">${logo(34)}<b>Mahesh Milan</b></div><h1>${ios ? 'iPhone app' : 'Android app'}</h1><p>Tap through the phone. It works like the real app, with sample people.</p>
      <label>Phone<select id="phone">${PHONES.map(p => `<option value="${p[0]}" ${p === phone ? 'selected' : ''}>${p[1]}</option>`).join('')}</select></label><label>Logged in as${whoSel()}</label>
      <nav>${[['index.html', 'All previews', 'back'], ['website.html', 'Website', 'arrow'], ['admin.html', 'Admin portal', 'arrow'], ios ? ['android.html', 'Android app', 'arrow'] : ['iphone.html', 'iPhone app', 'arrow']].map(x => `<a href="${x[0]}">${x[1]}${ic(x[2])}</a>`).join('')}</nav>`;
  }
  function fit() {
    const p = S.querySelector('.pho'); if (!p) return; const card = document.getElementById('side'), stacked = card && innerWidth < 760, fw = phone[2] + 24, fh = phone[3] + (phone[5] === 'button' ? 170 : 24);
    const s = Math.min(1, (innerHeight - (stacked ? card.offsetHeight + 44 : 36)) / fh, (innerWidth - 32) / fw), k = stacked ? Math.max(s, Math.min(1, (innerWidth - 32) / fw) * .8) : s; p.style.transform = `scale(${k})`; S.querySelector('.fit').style.cssText = `width:${fw * k}px;height:${fh * k}px`;
  }
  let mode = innerWidth < 760 ? 1 : 0, bm = bare();
  addEventListener('resize', () => { const m = narrow() ? 1 : 0; if (WEB && m !== mode) { c.kind = m ? 'app' : 'web'; c.last = ''; render(); } if (bare() !== bm) { bm = bare(); shell(); } mode = m; fit(); });

  /* ---------- events ---------- */
  S.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t || t.tagName === 'FORM') return; e.preventDefault(); if (t.dataset.a === 'back') c.isBack = 1; A[t.dataset.a] && A[t.dataset.a](c, t.dataset.v, t); });
  S.addEventListener('submit', e => { e.preventDefault(); if (!c.who) A.login(c); });
  S.addEventListener('change', e => {
    if (e.target.id === 'phone') { phone = PHONES.find(p => p[0] === e.target.value); return shell(); }
    if (e.target.id === 'who') return e.target.value ? login(c, e.target.value) : A.logout(c);
    if (e.target.dataset.m) { put(c.f, e.target.dataset.m, e.target.value); if (e.target.dataset.live) render(); }
  });
  S.addEventListener('input', e => { const k = e.target.dataset.m; if (!k) return; put(c.f, k, e.target.value); if (e.target.dataset.ty && e.target.value) { const [id, r] = e.target.dataset.ty.split(':'); Store.setTyping(meOf(c), id, r); } if (e.target.dataset.live && e.target.tagName === 'INPUT') render(); if (k === 'lid') { c.f.lwho = null; if (ACCOUNTS.includes(e.target.value.toUpperCase())) render(); } });
  S.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.getAttribute('role') === 'button') { e.preventDefault(); e.target.click(); } if (e.key === 'Escape' && c.sheet) A.close(c); if (e.key === 'Enter' && e.target.dataset.enter) { e.preventDefault(); const k = e.target.dataset.enter; if (k === 'send') A.send(c, e.target.dataset.ty); else A[k](c); } });
  S.addEventListener('toggle', e => { const d = e.target.dataset && e.target.dataset.d; if (d) c.ui['d' + d] = e.target.open; }, true);
  setInterval(() => { if (!document.hidden && !(document.activeElement && document.activeElement.tagName === 'SELECT')) all(); }, 60000);

  /* ---------- start: ?who=SB1042:mother&chat=SB2087&room=us, or ?out=1 for the logged-out page ---------- */
  let k = null; try { k = JSON.parse(sessionStorage.getItem(KEEP)); } catch (e) { }
  const start = Q.get('who') || (Q.has('out') || EMBED ? null : k && k.who !== undefined ? k.who : { web: 'SB1042:mother', ios: 'SB1042:self', android: 'SB2087:self' }[VIEW]);
  if (start && MEM[start] && Store.live(MEM[start].pid)) c.who = start;
  if (k && !Q.has('out') && !Q.has('who') && !EMBED) { if (Array.isArray(k.stack)) c.stack = k.stack; phone = PHONES.find(p => p[0] === k.phone) || phone; }
  if (c.who && Q.get('chat')) { c.stack = [['chats'], ['chat', Q.get('chat')]]; c.ui.room = Q.get('room') || 'all'; }
  if (c.who && Q.get('go')) c.stack = [[Q.get('go')]];
  shell();
})();
