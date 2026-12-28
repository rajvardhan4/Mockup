/* Shared building blocks: text, tags, cards, sheets. `c` is one device (website or app). */
window.LG = 'en';
window.T = (en, hi) => LG === 'hi' && hi ? hi : en;
window.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
window.meOf = c => MEM[c.who];
window.on = k => Store.s.addons[k];
window.prem = c => Store.s.prem[meOf(c).pid];

const REL = { Self: 'स्वयं', Mother: 'माताजी', Father: 'पिताजी', Brother: 'भाई', Sister: 'बहन' };
/* Mother and father are both shown as "Parents"; the first name beside it says which of them wrote. */
window.isPar = r => /Mother|Father|Parents/.test(r);
window.relWord = r => isPar(r) ? T('Parents', 'माता-पिता') : T(r, REL[r]);
window.hiOf = m => `${PR[m.pid].first} ${m.rel === 'Sister' ? 'की' : 'के'} ${isPar(m.rel) ? 'माता-पिता' : REL[m.rel]}`;
window.relCls = m => m.rel === 'Self' ? 'self' : m.rel === 'Team' ? 'team' : /Mother|Father/.test(m.rel) ? 'parent' : 'sib';
window.poss = n => n + (/s$/i.test(n) ? '’' : '’s');
/* THE main feature: turns "who sent this" into a visible label. Always icon + words + colour, never colour alone. */
window.tagText = (m, me) => m.rel === 'Team' ? 'Mahesh Milan' : m.id === me.id ? T('You', 'आप') : m.pid === me.pid ? relWord(m.rel) : m.rel === 'Self' ? T('Self', 'स्वयं') : T(`${poss(PR[m.pid].first)} ${relWord(m.rel)}`, hiOf(m));
window.tag = (m, me) => `<span class="tag ${relCls(m)}">${ic(m.rel === 'Self' ? 'user' : 'users')}${tagText(m, me)}</span>`;
window.byline = (id, me) => { const m = MEM[id]; return m.rel === 'Team' ? T('Mahesh Milan team', 'महेश मिलन टीम') : m.id === me.id ? T('you', 'आप') : m.pid === me.pid ? `${m.first} (${relWord(m.rel)})` : `${m.first} (${tagText(m, me)})`; };

window.cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
window.btn = (label, a, v, cls, icon, x) => `<button class="btn ${cls || ''}" data-a="${a}" data-v="${esc(v || '')}" ${x || ''}>${icon ? ic(icon) : ''}<span>${label}</span></button>`;
window.ib = (icon, label, a, v, cls) => `<button class="ib ${cls || ''}" data-a="${a}" data-v="${esc(v || '')}" aria-label="${esc(label)}" title="${esc(label)}">${ic(icon)}</button>`;
window.mface = (m, s) => m.rel === 'Team' ? `<span class="face plain teamf" style="--s:${s || 36}px">${logo((s || 36) * .62)}</span>` : `<span class="face ${relCls(m)}" style="--s:${s || 36}px">${portrait(m.id, m.look, 'face')}</span>`;
const PRIV = ['SB2203', 'SB1246'];
window.hidden = (c, p) => { const me = meOf(c); if (!on('blur') || p.id === me.pid || Store.connected(me.pid, p.id)) return false; const st = Store.s.set[p.id]; return st ? !!st.photoPriv : PRIV.includes(p.id); };
/* "Harsh" or "Harsh's family", depending on who uses that profile. */
window.famOf = p => Store.solo(p.id) ? p.first : T(`${poss(p.first)} family`, `${p.first} का परिवार`);
window.photo = (c, p, mode) => {
  if (!Store.pics(p.id).length) return `<span class="ph nophoto">${ic('user')}${mode === 'face' || p.id === meOf(c).pid ? '' : `<span role="button" tabindex="0" class="mini" data-a="askphoto" data-v="${p.id}">${Store.s.photoReq[meOf(c).pid + p.id] ? T('Photo requested', 'फ़ोटो माँगी गई') : T('Ask for a photo', 'फ़ोटो माँगें')}</span>`}</span>`;
  const h = hidden(c, p);
  return `<span class="ph ${h ? 'blur' : ''}">${portrait(p.id + ':self', p.look, mode)}${h && mode !== 'face' ? `<span class="lockd">${ic('lock')}${T('Shown after the interest is accepted', 'रिश्ता स्वीकार होने पर दिखेगी')}</span>` : ''}</span>`;
};
window.pface = (c, p, s) => `<span class="face plain" style="--s:${s || 44}px">${photo(c, p, 'face')}</span>`;
window.empty = (t, d, b) => `<div class="empty">${logo(54)}<h3>${t}</h3><p>${d}</p>${b || ''}</div>`;
window.facts = p => [`${p.age} ${T('yrs', 'वर्ष')}`, fmtH(p.h), p.city].join(', ');
window.inr = n => n >= 100 ? `₹${n / 100} ${T('crore', 'करोड़')}` : `₹${n} ${T('lakh', 'लाख')}`;
const mar = { Unmarried: 'अविवाहित', Divorcee: 'तलाक़शुदा' };
window.marW = m => T(m, mar[m]);

window.LISTS = [
  ['partner', 'Partner matches', 'आपके लिए रिश्ते'], ['reverse', 'Reverse matches', 'जिन्हें आप पसंद हैं'], ['daily', 'Daily suggestions', 'आज के सुझाव'], ['recent', 'Recently added', 'नए प्रोफ़ाइल'], ['newphoto', 'New photos', 'नई फ़ोटो'],
  ['visitors', 'Recent visitors', 'किसने देखा'], ['visited', 'Profiles you visited', 'आपने देखे'], ['contacts', 'Contacts viewed', 'देखे गए नंबर'],
  ['fav', 'Favourites', 'मनपसंद'], ['short', 'Shortlisted', 'चुने हुए'], ['ignore', 'Ignored', 'छोड़े हुए'], ['block', 'Blocked', 'ब्लॉक']];
window.listName = k => { const l = LISTS.find(x => x[0] === k); return T(l[1], l[2]); };

/* One interest, one set of actions. Every login and every screen uses this, so the logic is identical everywhere. */
window.actions = (c, p, big) => {
  const me = meOf(c), i = Store.interest(me.pid, p.id), B = big ? 'big' : '', kid = PR[me.pid].first;
  if (Store.marks(me.pid).block[p.id]) return `<div class="acts">${btn(T('Unblock', 'अनब्लॉक करें'), 'mark', 'block:' + p.id, B, 'block')}</div>`;
  if (!i) return `<div class="acts">${btn(T('Send interest', 'रिश्ता भेजें'), 'interest', p.id, 'pri ' + B, 'heart')}</div>`;
  if (i.status === 'accepted') return `<div class="acts">${btn(T('Open chat', 'बात करें'), 'chat', p.id, 'pri ' + B, 'chat')}</div>`;
  if (i.from === me.pid) {
    if (i.status === 'declined') return `<p class="st no">${ic('x')} ${T('They declined politely', 'उन्होंने मना कर दिया')}, ${byline(i.rby, me)}</p>`;
    return `<p class="st">${ic('clock')} ${T(`Interest sent by ${byline(i.by, me)}, ${ago(i.t)}`, `${byline(i.by, me)} ने भेजा, ${ago(i.t)}`)}</p><div class="acts">${btn(i.rem.length ? T(`Reminded ${i.rem.length}×`, `${i.rem.length} बार याद दिलाया`) : T('Send reminder', 'याद दिलाएँ'), 'remind', i.id, B, 'bell')}${btn(T('Cancel interest', 'वापस लें'), 'cancel', i.id, 'quiet ' + B, 'undo')}</div>`;
  }
  if (i.status === 'declined') return `<p class="st no">${ic('x')} ${T('Declined by', 'मना किया:')} ${byline(i.rby, me)}</p><div class="acts">${btn(T('Accept again', 'फिर से स्वीकारें'), 'accept', i.id, B, 'undo')}</div>`;
  if (i.wait && on('vote')) return me.rel === 'Self'
    ? `<p class="st ask">${mface(MEM[i.wait.by], 26)} ${T(`${byline(i.wait.by, me)} said yes. The final word is yours.`, `${byline(i.wait.by, me)} ने हाँ कहा। आख़िरी फ़ैसला आपका।`)}</p><div class="acts">${btn(T('Yes, accept', 'हाँ, स्वीकार'), 'accept', i.id, 'pri ' + B, 'check')}${btn(T('No', 'नहीं'), 'decline', i.id, B, 'x')}</div>`
    : `<p class="st ask">${ic('clock')} ${T(`${cap1(byline(i.wait.by, me))} said yes. Waiting for ${poss(kid)} OK.`, `${byline(i.wait.by, me)} ने हाँ कहा। ${kid} की हाँ बाकी है।`)}</p>`;
  return `<div class="acts">${btn(T('Accept', 'स्वीकार करें'), 'accept', i.id, 'pri ' + B, 'check')}${btn(T('Decline', 'मना करें'), 'decline', i.id, B, 'x')}</div>`;
};
window.votes = (c, p, small) => {
  const me = meOf(c); if (!on('vote') || Store.solo(me.pid)) return ''; const v = (Store.s.votes[me.pid] || {})[p.id] || {}, W = { yes: T('Yes', 'हाँ'), maybe: T('Thinking', 'सोच रहे'), no: T('No', 'नहीं') };
  if (small) { const l = Store.fam(me.pid).filter(m => v[m.id]); return l.length ? `<div class="vs">${l.map(m => `<span class="v ${v[m.id]}">${mface(m, 24)}${m.id === me.id ? T('You', 'आप') : m.first}: ${W[v[m.id]]}</span>`).join('')}</div>` : ''; }
  return `<section class="box fam"><h3>${T('What the family thinks', 'घर की राय')}</h3><p class="mut">${T('Only your family sees this.', 'यह सिर्फ़ आपके घर वाले देखते हैं।')}</p>
    <ul class="vl">${Store.fam(me.pid).map(m => `<li>${mface(m, 36)}<b>${m.first}</b> ${tag(m, me)}<span class="v ${v[m.id] || ''}">${v[m.id] ? W[v[m.id]] : T('Not yet', 'अभी नहीं')}</span></li>`).join('')}</ul>
    <div class="seg" role="group" aria-label="${T('Your opinion', 'आपकी राय')}">${['yes', 'maybe', 'no'].map(k => `<button class="${v[me.id] === k ? 'on' : ''}" data-a="vote" data-v="${p.id}:${k}">${W[k]}</button>`).join('')}</div></section>`;
};
window.gunaPill = (me, p) => { const g = guna(me.pid, p.id).total; return `<button class="guna ${g >= 24 ? 'hi' : g >= 18 ? 'mid' : 'lo'}" data-a="kres" data-v="${p.id}">${ic('kundali')}${T('Guna', 'गुण')} ${g}/36</button>`; };
window.verT = p => p.ver ? `<span class="ver" title="${T('ID verified', 'आईडी जाँची हुई')}">${ic('shield')}<i>${T('Verified', 'सत्यापित')}</i></span>` : '';

/* One profile is one horizontal row: photo, details, buttons. Same row on every screen, for every login.
   With `i` (an interest) the row shows who sent it and what they wrote. `best` adds the "Best match" badge. */
window.card = (c, p, i, best) => {
  const me = meOf(c), f = Store.fit(me.pid, p.id), sh = Store.marks(me.pid).short[p.id], by = i && MEM[i.by];
  const li = (icon, t) => `<li>${ic(icon)}<span>${t}</span></li>`;
  return `<article class="pc ${i ? 'pi' : ''} ${best ? 'best' : ''}"><button class="pic" data-a="open" data-v="${p.id}" aria-label="${T('Open profile of', 'प्रोफ़ाइल खोलें:')} ${p.name}">${photo(c, p)}</button>
    <div class="pcb">${best ? `<p class="bst">${ic('star')}${T('Best match today', 'आज का सबसे अच्छा रिश्ता')}</p>` : ''}<h3><button class="lk" data-a="open" data-v="${p.id}">${p.name}</button> ${verT(p)}</h3>
    <p class="fx">${p.age} ${T('yrs', 'वर्ष')}, ${fmtH(p.h)}${p.marital === 'Unmarried' ? '' : ', ' + marW(p.marital)}</p>
    <ul class="pcl">${li('pin', p.city)}${li('work', `${p.job}, ${inr(p.inc)}`)}${i ? '' : li('edu', p.edu)}</ul>
    ${i ? `<div class="from ${relCls(by)}">${mface(by, 38)}<div><b>${by.first}</b> ${tag(by, me)} <small>${ago(i.t)}</small>${i.msg ? `<p>${esc(i.msg)}</p>` : `<p class="mut">${T('Sent an interest', 'रिश्ता भेजा है')}</p>`}</div></div>` : `<div class="row"><span class="mpc">${f.pct}% ${T('match', 'मेल')}</span>${gunaPill(me, p)}<span class="mut sm seen">${seenTxt(p)}</span></div>${votes(c, p, 1)}`}</div>
    <footer>${actions(c, p)}<div class="marks">${ib('bookmark', sh ? T('Shortlisted', 'चुना हुआ') : T('Shortlist', 'चुनें'), 'mark', 'short:' + p.id, sh ? 'on' : '')}${on('compare') ? ib('compare', T('Compare', 'तुलना'), 'cmp', p.id, c.cmp.includes(p.id) ? 'on' : '') : ''}${ib('dots', T('More', 'और'), 'sheet', 'more:' + p.id)}</div></footer></article>`;
};
window.cards = (c, l) => l.length ? `<div class="list">${l.map(p => card(c, p)).join('')}</div>` : '';

/* Who uses the profile: only the candidate, or the candidate and the family. Same choice at registration and on the Family page. */
window.useBy = (solo, act, name) => `<div class="use2" role="group">${[[1, 'user', name ? T(`Only ${name}`, `सिर्फ़ ${name}`) : T('Only me', 'सिर्फ़ मैं'), T('No login for parents. Good if parents are not there or do not use the app.', 'माता-पिता का लॉगिन नहीं। अगर माता-पिता नहीं हैं या इस्तेमाल नहीं करते।')], [0, 'users', name ? T(`${name} and the family`, `${name} और परिवार`) : T('My family and I', 'मैं और मेरा परिवार'), T('Parents, brother or sister also get their own login.', 'माता-पिता, भाई या बहन को भी अपना लॉगिन मिलेगा।')]].map(x => `<button type="button" class="use ${!!x[0] === !!solo ? 'on' : ''}" aria-pressed="${!!x[0] === !!solo}" data-a="${act}" data-v="${x[0]}">${ic(x[1])}<span><b>${x[2]}</b><small>${x[3]}</small></span></button>`).join('')}</div>`;

/* ---------- form helpers ---------- */
window.get = (o, path) => path.split('.').reduce((x, k) => x == null ? x : x[k], o);
window.put = (o, path, v) => { const k = path.split('.'); const last = k.pop(); let x = o; k.forEach(q => x = x[q] || (x[q] = {})); x[last] = v; };
window.sel = (c, key, opts, label, live) => { const v = get(c.f, key); return `<label class="fld"><span>${label}</span><select data-m="${key}" ${live ? 'data-live="1"' : ''}>${opts.map(o => { const [val, tx] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(val)}" ${String(v) === String(val) ? 'selected' : ''}>${tx}</option>`; }).join('')}</select></label>`; };
window.inp = (c, key, label, ph, type) => `<label class="fld"><span>${label}</span><input data-m="${key}" type="${type || 'text'}" value="${esc(get(c.f, key) || '')}" placeholder="${esc(ph || '')}" autocomplete="off"></label>`;
window.area = (c, key, label, ph) => `<label class="fld wide"><span>${label}</span><textarea data-m="${key}" rows="4" placeholder="${esc(ph || '')}">${esc(get(c.f, key) || '')}</textarea></label>`;
window.multi = (c, key, opts, label) => { const v = get(c.f, key) || []; return `<div class="fld wide"><span>${label}</span><div class="chips">${opts.map(o => `<button type="button" class="chip ${v.includes(o) ? 'on' : ''}" aria-pressed="${v.includes(o)}" data-a="multi" data-v="${key}|${esc(o)}">${v.includes(o) ? ic('check') : ''}${o}</button>`).join('')}</div></div>`; };
window.sw = (on, a, v, label, d) => `<button class="swr" role="switch" aria-checked="${!!on}" data-a="${a}" data-v="${v}"><span><b>${label}</b>${d ? `<small>${d}</small>` : ''}</span><i class="sw ${on ? 'on' : ''}"></i></button>`;
window.segS = (cur, opts, key) => `<div class="seg">${opts.map(o => `<button class="${cur === o ? 'on' : ''}" data-a="set" data-v="${key}|${esc(o)}">${o}</button>`).join('')}</div>`;

/* ---------- sheets (dialogs) ---------- */
window.sheet = c => {
  if (!c.sheet) return ''; const [k, a, b] = c.sheet.split(':'), p = PR[a], me = meOf(c); let t = '', h = '';
  if (k === 'interest') {
    t = T(`Send interest to ${p.first}`, `${p.first} को रिश्ता भेजें`);
    h = `<div class="asme">${mface(me, 40)}<div><small>${T(`${famOf(p)} will see this from`, 'उन्हें यह नाम दिखेगा')}</small><b>${me.name}</b> <span class="tag ${relCls(me)}">${ic(me.rel === 'Self' ? 'user' : 'users')}${me.rel === 'Self' ? T('Self', 'स्वयं') : T(`${poss(PR[me.pid].first)} ${relWord(me.rel)}`, hiOf(me))}</span></div></div>
    ${prem(c) ? area(c, 'imsg', T('Add a message (optional)', 'संदेश लिखें (ज़रूरी नहीं)'), T('Say why you liked this profile', 'लिखें कि प्रोफ़ाइल क्यों पसंद आया')) + `<div class="chips">${(me.rel === 'Self' ? [T('Hi! I liked your profile and would love to talk.', 'नमस्ते! आपका प्रोफ़ाइल अच्छा लगा।')] : [T('Namaste. We liked the profile. Please see ours.', 'नमस्ते। हमें प्रोफ़ाइल पसंद आया। कृपया हमारा भी देखें।')]).map(x => `<button class="chip" data-a="fill" data-v="imsg|${esc(x)}">${x}</button>`).join('')}</div>` : `<p class="lockrow">${ic('lock')} ${T('Personal messages need Premium. The interest itself is free.', 'संदेश के लिए प्रीमियम चाहिए। रिश्ता भेजना मुफ़्त है।')}</p>`}
    <div class="acts">${btn(T('Send interest', 'रिश्ता भेजें'), 'dointerest', a, 'pri big', 'heart')}${btn(T('Not now', 'अभी नहीं'), 'close', '', 'big')}</div>`;
  } else if (k === 'more') {
    const m = Store.marks(me.pid); t = p.name;
    h = `<div class="menu">${[['star', m.fav[a] ? T('Remove from favourites', 'मनपसंद से हटाएँ') : T('Add to favourites', 'मनपसंद में रखें'), 'mark', 'fav:' + a], ['bookmark', m.short[a] ? T('Remove from shortlist', 'सूची से हटाएँ') : T('Shortlist', 'सूची में रखें'), 'mark', 'short:' + a], ['note', Store.solo(me.pid) ? T('Add a note', 'नोट लिखें') : T('Add a family note', 'घर का नोट लिखें'), 'sheet', 'note:' + a], ['chat', T('Message', 'संदेश'), 'chat', a], ['clock', T('History', 'अब तक क्या हुआ'), 'sheet', 'hist:' + a], ['share', T('Share profile', 'प्रोफ़ाइल भेजें'), 'sheet', 'share:' + a], ['x', m.ignore[a] ? T('Stop ignoring', 'वापस लाएँ') : T('Ignore', 'छोड़ें'), 'mark', 'ignore:' + a], ['block', m.block[a] ? T('Unblock', 'अनब्लॉक करें') : T('Block', 'ब्लॉक करें'), m.block[a] ? 'mark' : 'sheet', 'block:' + a], ['flag', T('Report misuse', 'शिकायत करें'), 'sheet', 'report:' + a]].map(x => `<button data-a="${x[2]}" data-v="${x[3]}">${ic(x[0])}${x[1]}</button>`).join('')}</div>`;
  } else if (k === 'note') {
    const l = (Store.s.notes[me.pid] || {})[a] || []; t = Store.solo(me.pid) ? T(`My notes on ${p.first}`, `${p.first} पर मेरे नोट`) : T(`Family notes on ${p.first}`, `${p.first} पर घर के नोट`);
    h = `<p class="mut">${T('The other family never sees these.', 'सामने वाला परिवार इन्हें नहीं देख सकता।')}</p>${l.map(x => `<div class="nt">${mface(MEM[x.by], 30)}<div><b>${byline(x.by, me)}</b> <small>${ago(x.t)}</small><p>${esc(x.text)}</p></div></div>`).join('')}${area(c, 'note', T('New note', 'नया नोट'), T('For example: ask about the job transfer', 'जैसे: नौकरी के तबादले के बारे में पूछना है'))}<div class="acts">${btn(T('Save note', 'नोट रखें'), 'donote', a, 'pri', 'check')}</div>`;
  } else if (k === 'hist') {
    t = T('What has happened so far', 'अब तक क्या हुआ'); const i = Store.interest(me.pid, a), ev = [];
    if (i) { ev.push([i.t, T(`${byline(i.by, me)} sent an interest`, `${byline(i.by, me)} ने रिश्ता भेजा`)]); i.rem.forEach(r => ev.push([r.t, T(`${byline(r.by, me)} sent a reminder`, `${byline(r.by, me)} ने याद दिलाया`)])); if (i.rby) ev.push([i.rt || i.t + 36e5, T(`${byline(i.rby, me)} ${i.status} it`, `${byline(i.rby, me)}: ${i.status === 'accepted' ? 'स्वीकार' : 'मना'}`)]); }
    Store.s.visits.filter(v => (v.to === a && v.by.startsWith(me.pid)) || (v.to === me.pid && v.by.startsWith(a))).forEach(v => ev.push([v.t, T(`${byline(v.by, me)} viewed the profile`, `${byline(v.by, me)} ने प्रोफ़ाइल देखा`)]));
    const ms = Store.msgs(me, a); if (ms.length) ev.push([ms[ms.length - 1].t, T(`${ms.length} messages so far`, `अब तक ${ms.length} संदेश`)]);
    h = ev.length ? `<ol class="hist">${ev.sort((x, y) => y[0] - x[0]).map(e => `<li><b>${e[1]}</b><small>${ago(e[0])}</small></li>`).join('')}</ol>` : `<p>${T('Nothing yet. Send an interest to begin.', 'अभी कुछ नहीं। रिश्ता भेजकर शुरू करें।')}</p>`;
  } else if (k === 'share') {
    t = T('Share profile', 'प्रोफ़ाइल भेजें'); h = `<p>${T('Send this profile to a relative. They see the biodata without phone numbers.', 'यह प्रोफ़ाइल रिश्तेदार को भेजें। फ़ोन नंबर नहीं दिखेगा।')}</p><div class="menu">${[['chat', 'WhatsApp'], ['send', T('Copy link', 'लिंक कॉपी करें')], ['download', T('Biodata PDF', 'बायोडाटा PDF')]].map(x => `<button data-a="demo" data-v="${esc(x[1])}: ${T('works in the final build', 'असली ऐप में चलेगा')}">${ic(x[0])}${x[1]}</button>`).join('')}</div>`;
  } else if (k === 'block') {
    t = T(`Block ${p.name}?`, `${p.name} को ब्लॉक करें?`); h = `<p>${T('They can no longer see your profile, message or call anyone in your family. You can undo this from Blocked.', 'वे आपका प्रोफ़ाइल नहीं देख सकेंगे और संदेश नहीं भेज सकेंगे। इसे बाद में बदला जा सकता है।')}</p><div class="acts">${btn(T('Block', 'ब्लॉक करें'), 'mark', 'block:' + a, 'pri big', 'block')}${btn(T('Keep', 'रहने दें'), 'close', '', 'big')}</div>`;
  } else if (k === 'report') {
    t = T('Report misuse', 'शिकायत करें'); h = `<p>${T('Our team checks every report. The member is not told who reported.', 'हमारी टीम हर शिकायत देखती है। आपका नाम नहीं बताया जाता।')}</p><div class="chips col">${[T('Fake profile or photo', 'नकली प्रोफ़ाइल या फ़ोटो'), T('Asked for money', 'पैसे माँगे'), T('Rude or improper messages', 'ग़लत संदेश'), T('Already married', 'पहले से शादीशुदा')].map(x => `<button class="chip" data-a="doreport" data-v="${a}|${esc(x)}">${x}</button>`).join('')}</div>`;
  } else if (k === 'contact') {
    const cs = Store.s.contacts[me.pid], used = Object.keys(cs).length;
    if (cs[a]) { t = T('Contact details', 'संपर्क'); h = `<dl class="kv big"><dt>${Store.solo(p.id) ? T('Phone', 'फ़ोन') : T('Parents', 'माता-पिता')}</dt><dd>${Store.solo(p.id) ? p.first : p.father} ${p.sur}<br>+91 90000 ${a.slice(2)}0</dd><dt>${T('Email', 'ईमेल')}</dt><dd>${p.sur.toLowerCase()}.family@example.com</dd><dt>${T('Address', 'पता')}</dt><dd>${p.city}, ${p.state}</dd></dl><p class="mut">${T(`${used} of 50 contacts used this month.`, `इस महीने 50 में से ${used} देखे।`)}</p>`; }
    else if (!prem(c)) { t = T('Contact details need Premium', 'नंबर के लिए प्रीमियम चाहिए'); h = `<p>${T('Interests stay free. If the other family accepts, they can also share their number with you.', 'रिश्ता भेजना मुफ़्त है। स्वीकार होने पर वे ख़ुद भी नंबर दे सकते हैं।')}</p>${btn(T('See Premium', 'प्रीमियम देखें'), 'go', 'plan', 'pri big', 'crown')}`; }
    else { t = T('View contact details?', 'नंबर देखें?'); h = `<p>${T(`This uses 1 of your 50 views this month. ${50 - used} left.`, `इस महीने के 50 में से 1 इस्तेमाल होगा। ${50 - used} बचे हैं।`)}</p><div class="acts">${btn(T('View contact', 'नंबर देखें'), 'docontact', a, 'pri big', 'phone')}${btn(T('Not now', 'अभी नहीं'), 'close', '', 'big')}</div>`; }
  } else if (k === 'meet') {
    t = T('Plan a meeting', 'मिलने का समय तय करें'); const one = Store.solo(me.pid) || Store.solo(a), two = Store.solo(me.pid) && Store.solo(a), W = two ? ['Just us two'] : one ? ['With family', 'Just us two'] : ['Both families', 'Parents', 'Just us two']; c.f.mt = c.f.mt || { type: 'Phone call', day: 'Saturday', time: '4:00 pm', who: b === 'us' ? 'Just us two' : b === 'elders' ? 'Parents' : W[0] }; if (!W.includes(c.f.mt.who)) c.f.mt.who = W[0];
    h = `<div class="grid2">${sel(c, 'mt.type', [['Phone call', T('Phone call', 'फ़ोन पर बात')], ['Video call', T('Video call', 'वीडियो कॉल')], ['Meeting at home', T('Meeting at home', 'घर पर मिलना')], ['Meeting outside', T('Meeting outside', 'बाहर मिलना')]], T('What', 'कैसे'))}${sel(c, 'mt.who', W, T('Who', 'कौन'))}${sel(c, 'mt.day', ['Tomorrow', 'Saturday', 'Sunday', 'Next Saturday', 'Next Sunday'], T('Day', 'दिन'))}${sel(c, 'mt.time', ['11:00 am', '1:00 pm', '4:00 pm', '6:30 pm', '8:00 pm'], T('Time', 'समय'))}</div><div class="acts">${btn(T('Send for approval', 'पूछने के लिए भेजें'), 'domeet', a + ':' + b, 'pri big', 'cal')}</div>`;
  } else if (k === 'invite') {
    t = T('Add a family member', 'घर का सदस्य जोड़ें'); h = `<p>${T('They get their own login by SMS. Their relation is shown on every message they send.', 'उन्हें SMS से अपना लॉगिन मिलेगा। हर संदेश पर उनका रिश्ता दिखेगा।')}</p><div class="grid2">${sel(c, 'inv.rel', ['Parents', 'Brother', 'Sister', 'Other relative'], T('Relation', 'रिश्ता'))}${inp(c, 'inv.phone', T('Mobile number', 'मोबाइल नंबर'), '', 'tel')}</div><div class="acts">${btn(T('Send invite', 'न्योता भेजें'), 'doinvite', '', 'pri big', 'send')}</div>`;
  } else if (k === 'delete') {
    t = T('Leave Mahesh Milan?', 'प्रोफ़ाइल हटाएँ?'); h = `<p>${T('If you found your match, tell us the story first. Deleting removes the profile for the whole family.', 'अगर रिश्ता मिल गया है तो पहले अपनी कहानी बताएँ। हटाने पर पूरे परिवार का प्रोफ़ाइल हट जाएगा।')}</p><div class="acts">${btn(T('Share our story', 'कहानी बताएँ'), 'go', 'stories', 'pri', 'heart')}${btn(T('Delete profile', 'प्रोफ़ाइल हटाएँ'), 'demo', T('Nothing was deleted, this is a mockup', 'कुछ नहीं हटा, यह नमूना है'), '', 'x')}</div>`;
  }
  return `<div class="shade" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(t)}"><header><h2>${t}</h2>${ib('x', T('Close', 'बंद करें'), 'close')}</header><div class="shb" data-s="sheet">${h}</div></div>`;
};
