/* Icons, logo and photos. */
(function () {
  const P = {
    home: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
    heart: '<path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z"/>',
    chat: '<path d="M4 5h16v11H11l-4.5 4v-4H4Z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>',
    users: '<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c.6-3.700 3-5.500 6.500-5.500s5.900 1.800 6.500 5.500"/><path d="M15.500 5.300a3.500 3.500 0 0 1 0 6.400M18 14.900c2 .8 3.200 2.500 3.500 5.100"/>',
    star: '<path d="m12 4 2.500 5.200 5.700.8-4.100 4 1 5.700L12 17l-5.100 2.700 1-5.700-4.100-4 5.700-.8Z"/>',
    bookmark: '<path d="M6.500 4h11v16.500L12 16.300l-5.500 4.200Z"/>',
    note: '<path d="M5 4h14v11l-5 5H5Z"/><path d="M14 20v-5h5M8.500 8.500h7M8.500 12h4"/>',
    block: '<circle cx="12" cy="12" r="8"/><path d="m6.500 6.500 11 11"/>',
    share: '<circle cx="17.500" cy="5.500" r="2.500"/><circle cx="6.500" cy="12" r="2.500"/><circle cx="17.500" cy="18.500" r="2.500"/><path d="m8.700 10.700 6.600-3.900M8.700 13.300l6.600 3.900"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
    back: '<path d="m14.500 5-7 7 7 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    right: '<path d="m9.500 5 7 7-7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15Z"/><path d="M10 21h4"/>',
    phone: '<path d="M5 4h4l1.500 5L8 10.500a12 12 0 0 0 5.500 5.500l1.500-2.500 5 1.500v4c-8 1.500-16.500-7-15-15Z"/>',
    video: '<path d="M3.500 6.500h11v11h-11Z"/><path d="m14.500 11 6-3.500v9l-6-3.500"/>',
    mic: '<rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
    speaker: '<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4Z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>',
    send: '<path d="M4 12 20 4l-5 16-3.500-6.500Z"/><path d="M11.500 13.500 20 4"/>',
    cal: '<rect x="4" y="5.500" width="16" height="14.500" rx="1.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',
    lock: '<rect x="5.500" y="10.500" width="13" height="9.500" rx="1.500"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>',
    eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="3"/>',
    gear: '<circle cx="12" cy="12" r="3.200"/><path d="M12 3.500v3M12 17.500v3M3.500 12h3M17.500 12h3M6 6l2.100 2.100M15.900 15.900 18 18M18 6l-2.100 2.100M8.100 15.900 6 18"/>',
    dots: '<path d="M5.500 12h.01M12 12h.01M18.500 12h.01" stroke-width="3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    kundali: '<path d="M4 4h16v16H4Z"/><path d="m4 4 16 16M20 4 4 20M12 4l8 8-8 8-8-8Z"/>',
    camera: '<path d="M3.500 7.500h4L9 5h6l1.500 2.500h4v12h-17Z"/><circle cx="12" cy="13" r="3.500"/>',
    crown: '<path d="m4 8 4 4 4-7 4 7 4-4-1.500 10h-13Z"/>',
    edit: '<path d="m4 20 1-4.500L16 4.500l3.500 3.500-11 11Z"/>',
    filter: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    flag: '<path d="M6 21V4h12l-2.500 4L18 12H6"/>',
    logout: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
    pin: '<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11Z"/><circle cx="12" cy="10" r="2.300"/>',
    work: '<rect x="3.500" y="7.500" width="17" height="12" rx="1.500"/><path d="M9 7.500V5h6v2.500M3.500 13h17"/>',
    edu: '<path d="m2.500 9 9.500-4.500L21.500 9 12 13.500Z"/><path d="M6.500 11.500v5c3 2.500 8 2.500 11 0v-5"/>',
    compare: '<path d="M4 5h6.500v14H4ZM13.500 5H20v14h-6.500Z"/>',
    help: '<circle cx="12" cy="12" r="8.500"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .8-1 1.700M12 16.700h.01"/>',
    sort: '<path d="M7 5v14M4 16l3 3 3-3M13 7h7M13 12h5M13 17h3"/>',
    download: '<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>',
    clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.500l3.500 2"/>',
    shield: '<path d="M12 3.500 19 6v6c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6Z"/><path d="m9 12 2.200 2.200L15.200 10"/>',
    play: '<path d="M8 5.500v13l10.500-6.500Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    undo: '<path d="M8 5 4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11H9"/>',
    upload: '<path d="M12 20V9M7.500 13 12 8.500l4.500 4.500M5 4h14"/>'
  };
  window.ic = (n, s) => `<svg class="ic" viewBox="0 0 24 24" ${s ? `style="width:${s}px;height:${s}px"` : ''} aria-hidden="true">${P[n] || ''}</svg>`;

  /* The logo: the wedding knot (gathbandhan). One thread is the candidate, the other is the family. */
  window.logo = (s) => `<svg class="knot" viewBox="0 0 48 40" style="width:${s}px;height:${s * 40 / 48}px" aria-hidden="true">
    <g fill="none" stroke-width="5.200" stroke-linecap="round">
      <path d="M4 35C13 35 17 27 24 20S34 6 40 9s3 12-4 13-11-2-12-2" stroke="var(--k1,#c4124f)"/>
      <path d="M44 35C35 35 31 27 24 20S14 6 8 9s-3 12 4 13 11-2 12-2" stroke="var(--k2,#0b6b62)"/>
      <path d="M20.500 23.700 24 20l3.300-3.600" stroke="var(--k1,#c4124f)"/>
    </g></svg>`;

  const SK = ['#f0c6a2', '#e3b088', '#d39b70', '#c1865c'];
  const shade = (hex, k) => {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + 255 * k)));
    return '#' + [n >> 16, n >> 8 & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
  };
  function buti(col) { // small block-print flowers behind the person
    let s = '';
    for (let r = 0; r < 8; r++) for (let q = 0; q < 6; q++) {
      const x = q * 40 + (r % 2 ? 20 : 0), y = r * 34 + 6;
      s += `<g transform="translate(${x} ${y})"><circle r="1.800"/><circle cy="-5" r="2.300"/><circle cx="4.700" cy="-1.600" r="2.300"/><circle cx="3" cy="4" r="2.300"/><circle cx="-3" cy="4" r="2.300"/><circle cx="-4.700" cy="-1.600" r="2.300"/></g>`;
    }
    return `<g fill="${col}">${s}</g>`;
  }
  function draw(o) {
    const sk = SK[o.sk || 0], sd = shade(sk, -.09), old = o.old;
    const hr = old ? (o.g === 'F' ? '#5b5358' : '#8d8a8c') : ['#241a1c', '#33211c', '#1b1719'][o.hc || 0];
    const c = o.cl, c2 = o.c2, F = o.g === 'F';
    let back = '', front = '', body = '', extra = '';
    // body
    const sh = 'M22 240c2-42 20-58 50-65l28-6 28 6c30 7 48 23 50 65Z';
    if (o.wear === 'saree') body = `<path d="${sh}" fill="${c2}"/><path d="M58 178c8 26 30 44 62 62H22c2-36 14-54 36-62Z" fill="${c}"/><path d="M58 178c8 26 30 44 62 62h-10c-32-16-52-34-59-59Z" fill="${shade(c, .16)}"/>`;
    else if (o.wear === 'blazer') body = `<path d="${sh}" fill="${c}"/><path d="M80 171 100 214l20-43-20 6Z" fill="${c2}"/><path d="M80 171 66 186l14 10-6 8 26 36V214ZM120 171l14 15-14 10 6 8-26 36V214Z" fill="${shade(c, .08)}"/>`;
    else if (o.wear === 'bandi') body = `<path d="${sh}" fill="${c2}"/><path d="M62 178 50 240h100l-12-62-20-6-18 10-18-10Z" fill="${c}"/><path d="M100 182v58" stroke="${shade(c, -.14)}" stroke-width="2"/><g fill="${shade(c, .3)}"><circle cx="100" cy="196" r="2.200"/><circle cx="100" cy="212" r="2.200"/><circle cx="100" cy="228" r="2.200"/></g>`;
    else body = `<path d="${sh}" fill="${c}"/><path d="M84 170c3 16 9 26 16 26s13-10 16-26l-16 4Z" fill="${sk}"/><path d="M83 170c3 18 9 29 17 29s14-11 17-29" fill="none" stroke="${c2}" stroke-width="4"/><path d="M100 199v41" stroke="${c2}" stroke-width="3"/>`;
    const neck = `<path d="M87 138h26v34c-4 9-22 9-26 0Z" fill="${sd}"/>`;
    const face = `<path d="M69 92c0-27 13-40 31-40s31 13 31 40c0 30-15 55-31 55S69 122 69 92Z" fill="${sk}"/>`;
    const ears = `<ellipse cx="68" cy="101" rx="5" ry="8.500" fill="${sd}"/><ellipse cx="132" cy="101" rx="5" ry="8.500" fill="${sd}"/>`;
    if (F) {
      if (o.hs === 'bun') { back = `<circle cx="100" cy="36" r="17" fill="${hr}"/><path d="M62 104c-4-44 14-62 38-62s42 18 38 62c-3 14-8 18-12 18H74c-4 0-9-4-12-18Z" fill="${hr}"/>`; }
      else if (o.hs === 'bob') back = `<path d="M58 134c-8-62 10-94 42-94s50 32 42 94c-1 9-14 10-20 6H78c-6 4-19 3-20-6Z" fill="${hr}"/>`;
      else back = `<path d="M56 196c-12-28 0-52 0-84 0-46 18-72 44-72s44 26 44 72c0 32 12 56 0 84-10 6-24 2-28-8H84c-4 10-18 14-28 8Z" fill="${hr}"/>`;
      front = `<path d="M100 47c-22 0-34 16-34 50 10-8 28-20 34-46 6 26 24 38 34 46 0-34-12-50-34-50Z" fill="${hr}"/>`;
      if (o.wear !== 'blazer') extra += `<circle cx="100" cy="84" r="2.600" fill="#b3123f"/>`;
      extra += `<g fill="#e2a526"><circle cx="67" cy="113" r="3.200"/><path d="m67 115 4 9h-8Z"/><circle cx="133" cy="113" r="3.200"/><path d="m133 115 4 9h-8Z"/></g>`;
    } else {
      if (o.hs === 'curl') front = `<path d="M65 92c-8-30 8-50 26-49 6-6 20-6 26 1 18 2 26 22 18 48-3-10-6-16-12-20-10 4-34 5-46-1-6 5-9 11-12 21Z" fill="${hr}"/>`;
      else if (o.hs === 'side') front = `<path d="M65 94c-6-34 10-53 36-53 24 0 40 18 34 53-3-12-7-20-12-24-14 0-28-4-38-13-3 12-14 20-20 37Z" fill="${hr}"/>`;
      else front = `<path d="M66 93c-6-32 10-50 34-50s40 18 34 50c-2-12-6-19-10-23-14 4-34 4-48 0-4 4-8 11-10 23Z" fill="${hr}"/>`;
      if (o.beard) extra += `<path d="M69 98c0 32 15 52 31 52s31-20 31-52c-3 12-7 17-12 19-10-5-28-5-38 0-5-2-9-7-12-19Z" fill="${hr}" opacity=".92"/>`;
      if (old) extra += `<path d="M86 121c6-6 22-6 28 0-6 3-22 3-28 0Z" fill="${hr}"/>`;
    }
    const lip = F ? '#b23a4e' : '#94523f';
    const eyes = `<g fill="none" stroke="${old ? '#5a5054' : '#2a1d1c'}" stroke-width="2.600" stroke-linecap="round"><path d="M79 88c4-3 9-3 13-1M108 87c4-2 9-2 13 1"/></g><g fill="#2a1d1c"><ellipse cx="86" cy="98" rx="3" ry="3.600"/><ellipse cx="114" cy="98" rx="3" ry="3.600"/></g>${F ? '<path d="M80 97c3-4 8-5 12-2M120 97c-3-4-8-5-12-2" fill="none" stroke="#2a1d1c" stroke-width="1.800" stroke-linecap="round"/>' : ''}`;
    const nose = `<path d="M101 100c1 5 3 8 1 10-1 1-3 1-4 0" fill="none" stroke="${shade(sk, -.2)}" stroke-width="2" stroke-linecap="round"/>`;
    const mouth = `<path d="M90 125c6 6 14 6 20 0-4 9-16 9-20 0Z" fill="${lip}"/>`;
    const glass = o.gl ? `<g fill="none" stroke="#2b2430" stroke-width="2.400"><rect x="75" y="90" width="21" height="16" rx="6"/><rect x="104" y="90" width="21" height="16" rx="6"/><path d="M96 97h8"/></g>` : '';
    return `<rect width="200" height="240" fill="${o.bg}"/>${buti(shade(o.bg, .1))}${back}${neck}${ears}${body}${face}${F ? '' : extra}${nose}${eyes}${mouth}${front}${F ? extra : ''}${glass}`;
  }
  /* Real-looking sample photos (AI-made stock pictures, not real members) live in img/.
     SB1042.jpg = profile photo, SB1042-f.jpg = face, SB1042-mother.jpg = a parent, SB1042g1.jpg = second photo. */
  const file = (key, mode) => {
    const m = /^(SB\d+)(?::(\w+)|g(\d+))$/.exec(key); if (!m) return null; const [, id, who] = m;
    return who && who !== 'self' ? `${id}-${who}` : id + (mode === 'face' ? '-f' : '');
  };
  /* One photo entry: { f } is a file in img/, otherwise it is an upload kept in this browser under its id. */
  window.picSrc = (e, mode) => e.f ? `img/${e.f}${mode === 'face' && !/g\d/.test(e.f) ? '-f' : ''}.jpg` : localStorage.getItem('sambandh-pic-' + e.id) || '';
  window.picImg = (e, mode, alt) => `<img class="pt" src="${picSrc(e, mode)}" alt="${alt || ''}" decoding="sync" draggable="false">`;
  const cache = {};
  window.portrait = (key, o, mode) => {
    const f = file(key, mode), m = (window.MEM || {})[key], p = (window.PR || {})[key.slice(0, 6)];
    const st = window.Store && Store.s, own = st && /:self$/.test(key) && st.pics[key.slice(0, 6)], mine = st && st.mpic[key], nm = m ? m.first : p ? p.first : '';
    if (own) { const e = Store.mainPic(key.slice(0, 6)); return e ? picImg(e, mode, nm) : `<span class="ph nophoto">${ic('user')}</span>`; }
    if (mine && Store.picOk(mine, key.slice(0, 6))) return picImg(mine, mode, nm);
    if (f) return `<img class="pt" src="img/${f}.jpg" alt="${nm}" decoding="sync" draggable="false">`;
    const inner = cache[key] || (cache[key] = draw(o)); // drawn placeholder, only if a photo file is missing
    return `<svg class="pt" viewBox="${mode === 'face' ? '40 34 120 120' : '0 0 200 240'}" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Placeholder photo">${inner}</svg>`;
  };
})();
