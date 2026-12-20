const SAM_HAIR_STYLES_V15 = { H7:'Spiky Up', H8:'Middle Part', H9:'Wavy Volume', H10:'Undercut', H11:'Soft Mohawk', H12:'Slick Back' };
// Code Sam v15 — v13 professional outfit/soft face/expressions, 6 more hair varieties H7-H12.
// Same soft friendly face + hair shape; smoother outlines, subtle flat shading, cleaner clothes/hands.
function samV15SVG(pose, hairStyle, uid) {
  hairStyle = hairStyle || 'H7';
  uid = uid || ('v15-' + pose + '-' + hairStyle);
  const g = n => `${n}-${uid}`;

  const defs = `<defs>
    <linearGradient id="${g('skin')}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFD9B0"/><stop offset=".55" stop-color="#FFC794"/><stop offset="1" stop-color="#F7AE74"/>
    </linearGradient>
    <linearGradient id="${g('hair')}" x1="0" y1="0" x2=".7" y2="1">
      <stop offset="0" stop-color="#8A5A33"/><stop offset=".5" stop-color="#6E4423"/><stop offset="1" stop-color="#54300F"/>
    </linearGradient>
    <linearGradient id="${g('hoodie')}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2A4A7F"/><stop offset=".5" stop-color="#1D3866"/><stop offset="1" stop-color="#13294D"/>
    </linearGradient>
    <linearGradient id="${g('jeans')}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4A5568"/><stop offset=".5" stop-color="#374151"/><stop offset="1" stop-color="#232B36"/>
    </linearGradient>
    <linearGradient id="${g('shoe')}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#A97443"/><stop offset="1" stop-color="#6E4423"/>
    </linearGradient>
    <radialGradient id="${g('iris')}" cx=".4" cy=".35" r=".8">
      <stop offset="0" stop-color="#A66A35"/><stop offset=".6" stop-color="#6E3F16"/><stop offset="1" stop-color="#3E2008"/>
    </radialGradient>
    <radialGradient id="${g('shadow')}" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>`;

  // ---- hands -------------------------------------------------------------
  const finger = (x, y, len, rot) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-5" y="${-len}" width="10" height="${len + 6}" rx="5" fill="url(#${g('skin')})" stroke="#D98E55" stroke-width="1.5" stroke-linejoin="round"/></g>`;
  // open palm, fingers up; flip=1 right hand, -1 left
  const handOpen = (x, y, rot, flip) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip} 1)">
      ${finger(-13, -6, 24, -10)}${finger(-4.5, -9, 29, -3)}${finger(4.5, -9, 27, 4)}${finger(13, -6, 20, 12)}
      ${finger(19, 4, 17, 52)}
      <path d="M-17,-8 Q-19,14 -8,22 Q4,29 14,20 Q20,10 17,-8 Q0,-16 -17,-8Z" fill="url(#${g('skin')})" stroke="#D98E55" stroke-width="1.8"/>
      <path d="M-10,6 Q0,11 10,5" fill="none" stroke="#D98E55" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
    </g>`;
  const handFist = (x, y, rot, flip) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip} 1)">
      <path d="M-16,-12 Q-18,10 -8,18 Q4,25 14,16 Q20,6 16,-12 Q0,-20 -16,-12Z" fill="url(#${g('skin')})" stroke="#D98E55" stroke-width="1.8"/>
      <path d="M-13,-8 Q-6,-13 0,-8 Q6,-13 13,-8 M-12,1 Q0,6 12,0" fill="none" stroke="#C97F45" stroke-width="2" stroke-linecap="round"/>
      <path d="M14,-2 Q22,2 17,10 Q12,14 8,9" fill="url(#${g('skin')})" stroke="#D98E55" stroke-width="1.8"/>
    </g>`;
  // relaxed hanging hand, fingers down
  const handDown = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">
      <path d="M-14,-14 Q-17,8 -10,20 Q-6,27 -1,22 L0,26 Q5,29 8,22 Q13,26 15,18 Q17,2 13,-14 Q0,-20 -14,-14Z" fill="url(#${g('skin')})" stroke="#D98E55" stroke-width="1.8"/>
      <path d="M-6,4 L-5,18 M2,5 L3,20 M9,3 L10,15" stroke="#C97F45" stroke-width="1.7" stroke-linecap="round" fill="none"/>
      <path d="M14,-4 Q22,2 16,10 Q11,13 9,7" fill="url(#${g('skin')})" stroke="#D98E55" stroke-width="1.8"/>
    </g>`;

  // ---- arms (sleeve = thick stroked path with outline underlay) ----------
  const sleeve = d => `
    <path d="${d}" fill="none" stroke="#0E1E38" stroke-width="52" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="url(#${g('hoodie')})" stroke-width="44" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#7FB2E5" stroke-width="7" stroke-linecap="round" opacity=".35" transform="translate(-7 -5)"/>`;
  const cuff = (x, y, rot) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-24" y="-11" width="48" height="22" rx="9" fill="#162E52"/><path d="M-14,-10 L-14,10 M0,-11 L0,11 M14,-10 L14,10" stroke="#2A4A7F" stroke-width="3"/></g>`;

  const seg=(x1,y1,x2,y2,w=44)=>`
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0E1E38" stroke-width="${w+8}" stroke-linecap="round"/>
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="url(#${g('hoodie')})" stroke-width="${w}" stroke-linecap="round"/>
    <line x1="${x1-6}" y1="${y1-4}" x2="${x2-6}" y2="${y2-4}" stroke="#7FB2E5" stroke-width="6" stroke-linecap="round" opacity=".3"/>`;
  const elbow=(x,y)=>`<circle cx="${x}" cy="${y}" r="21" fill="url(#${g('hoodie')})"/><path d="M${x-14},${y+8} Q${x},${y+15} ${x+14},${y+8}" fill="none" stroke="#12263F" stroke-width="3.4" opacity=".6"/>`;
  let armsBack = '', armsFront = '', armsMid = '';
  if (pose === 'confused') {
    armsBack = seg(130,244,78,332)+seg(78,332,68,270,40)+elbow(78,332)
             + seg(270,244,322,332)+seg(322,332,332,270,40)+elbow(322,332);
    armsFront = cuff(68,276,6)+cuff(332,276,-6)+handOpen(64,242,-12,-1)+handOpen(336,242,12,1);
  } else if (pose === 'shocked') {
    armsBack = seg(130,244,72,358)+seg(72,358,130,208,40)+elbow(72,358)
             + seg(270,244,328,358)+seg(328,358,270,208,40)+elbow(328,358);
    armsFront = cuff(128,214,-38)+cuff(272,214,38);
  } else if (pose === 'thinking') {
    armsBack = seg(130,244,106,354)+seg(106,354,104,436,40)+elbow(106,354)
             + seg(270,244,326,364)+elbow(326,364);
    armsMid = seg(326,364,250,220,40);
    armsFront = cuff(104,432,2)+handDown(104,464,-1)+cuff(254,226,42);
  } else {
    armsBack = seg(130,244,106,354)+seg(106,354,104,436,40)+elbow(106,354)
             + seg(270,244,334,318)+seg(334,318,337,244,40)+elbow(334,318);
    armsFront = cuff(104,432,2)+handDown(104,464,-1)+cuff(337,250,-4)+handFist(339,212,-6,1);
  }

  // ---- legs + shoes ------------------------------------------------------
  const legs = `
    <path d="M134,448 L266,448 L256,786 L218,786 L205,566 Q200,550 195,566 L182,786 L144,786 Z"
      fill="url(#${g('jeans')})" stroke="#1F2937" stroke-width="3" stroke-linejoin="round"/>
    <path d="M195,566 L183,786 L168,786 L182,560 Z" fill="#111827" opacity=".45"/>
    <path d="M205,566 L217,786 L232,786 L218,560 Z" fill="#111827" opacity=".45"/>
    <path d="M150,470 Q146,620 152,770 M250,470 Q254,620 248,770" fill="none" stroke="#9AA7B5" stroke-width="6" opacity=".5" stroke-linecap="round"/>
    <path d="M138,462 Q160,486 186,478 M262,462 Q240,486 214,478" fill="none" stroke="#1F2937" stroke-width="3"/>
    <path d="M200,458 L200,512 Q200,528 214,530" fill="none" stroke="#1F2937" stroke-width="3"/>
    <path d="M142,470 L146,780 M258,470 L254,780" fill="none" stroke="#CBD5E1" stroke-width="2.4" stroke-dasharray="7 6" opacity=".8"/>
    <path d="M142,752 Q162,744 182,752 M218,752 Q238,744 258,752" fill="none" stroke="#1F2937" stroke-width="3" opacity=".7"/>
    <path d="M140,772 L184,772 M216,772 L260,772" stroke="#1F2937" stroke-width="3" opacity=".6"/><path d="M143,758 L183,758 L182,786 L144,786Z M217,758 L257,758 L256,786 L218,786Z" fill="#FFFFFF" opacity=".10"/>`;
  const shoe = flip => `<g transform="translate(200 0) scale(${flip} 1) translate(-200 0)">
      <path d="M146,778 L190,778 L193,800 Q197,818 176,822 L98,824 Q76,824 82,806 Q87,790 114,786 Q136,783 146,778Z"
        fill="url(#${g('shoe')})" stroke="#54300F" stroke-width="3" stroke-linejoin="round"/>
      <path d="M88,810 Q140,818 192,810 L192,818 Q140,826 92,820Z" fill="#54300F"/><path d="M92,812 Q140,818 190,812" fill="none" stroke="#3E2008" stroke-width="3"/>
      <path d="M128,790 L146,798 M140,786 L158,794 M152,783 L168,790" stroke="#54300F" stroke-width="4" stroke-linecap="round"/>
      <path d="M104,806 Q130,800 160,804" fill="none" stroke="#C89B6A" stroke-width="5" stroke-linecap="round"/>
    </g>`;

  // ---- torso -------------------------------------------------------------
  const torso = `
    <path d="M158,196 Q124,204 114,240 Q108,336 124,424 L276,424 Q292,336 286,240 Q276,204 242,196 Q226,224 200,226 Q174,224 158,196Z"
      fill="url(#${g('hoodie')})" stroke="#0E1E38" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M168,202 L200,300 L232,202 Q218,222 200,224 Q182,222 168,202Z" fill="#FFFFFF"/>
    <path d="M168,202 L200,300 L186,424 L138,424 Q128,320 140,232Z" fill="url(#${g('hoodie')})"/>
    <path d="M232,202 L200,300 L214,424 L262,424 Q272,320 260,232Z" fill="url(#${g('hoodie')})"/>
    <path d="M168,202 L200,300 L182,286 L156,224Z" fill="#162E52"/>
    <path d="M232,202 L200,300 L218,286 L244,224Z" fill="#162E52"/>
    <path d="M168,202 L186,228 L200,214 L214,228 L232,202 L218,196 Q200,210 182,196Z" fill="#E8EEF5"/>
    <circle cx="200" cy="322" r="3.4" fill="#CBD5E1"/><circle cx="200" cy="354" r="3.4" fill="#CBD5E1"/>
    <path d="M238,300 L262,300 L258,322 L242,322Z" fill="#E9B84C"/>
    <circle cx="200" cy="408" r="6" fill="#0E1E38" stroke="#7FB2E5" stroke-width="2"/>
    <path d="M126,250 Q118,340 128,416" fill="none" stroke="#7FB2E5" stroke-width="8" opacity=".35" stroke-linecap="round"/>
    <path d="M274,250 Q282,340 272,416" fill="none" stroke="#0E1E38" stroke-width="9" opacity=".45" stroke-linecap="round"/>
    <path d="M120,424 L280,424 L278,446 L122,446Z" fill="#13294D"/>
    <path d="M132,446 L268,446 L268,464 L132,464Z" fill="#54300F"/>
    <path d="M132,446 L268,446 L268,452 L132,452Z" fill="#7A4A21"/>
    <rect x="186" y="447" width="28" height="16" rx="3" fill="none" stroke="#E9B84C" stroke-width="4"/>
    <rect x="152" y="444" width="10" height="22" fill="#374151"/><rect x="238" y="444" width="10" height="22" fill="#374151"/>`;

  // ---- face v12: v6 soft friendly flat B, polished only -----------------------------------
  const happy = pose === 'happy';
  const freck = (pts, r, op) => pts.map(p =>
    `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#C47B4A" opacity="${op}"/>`).join('');
  // v13 expressions: distinct brows/eyes/mouth/cheeks, soft friendly, no stare
  const eye = cx => {
    if (happy) return `<path d="M${cx-14},143 Q${cx},126 ${cx+14},143" fill="none" stroke="#2B1A0C" stroke-width="6.4" stroke-linecap="round"/><path d="M${cx-11},150 Q${cx},156 ${cx+11},150" fill="none" stroke="#E8A06A" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`;
    if (pose==='shocked') return `<ellipse cx="${cx}" cy="138" rx="12" ry="14" fill="#FFF"/><ellipse cx="${cx}" cy="140" rx="6.5" ry="9" fill="#2B1A0C"/><circle cx="${cx+2.4}" cy="135" r="2.6" fill="#FFF"/>`;
    if (pose==='confused') { const dy=cx<200?-2:3, r=cx<200?7.5:6.5; return `<ellipse cx="${cx+(cx<200?2:-2)}" cy="${138+dy}" rx="${r}" ry="${r+2.5}" fill="#2B1A0C"/><circle cx="${cx+(cx<200?4.4:-.2)}" cy="${134+dy}" r="2.4" fill="#FFF"/>`; }
    // thinking: pupils look up-right, curious
    return `<ellipse cx="${cx}" cy="138" rx="9" ry="11" fill="#FFF" opacity=".95"/><ellipse cx="${cx+3}" cy="134" rx="5.5" ry="7.5" fill="#2B1A0C"/><circle cx="${cx+5}" cy="131" r="2.2" fill="#FFF"/>`;
  };
  const brows = {
    happy:    `<path d="M152,110 Q169,100 187,108 M213,108 Q231,100 248,110" fill="none" stroke="#54300F" stroke-width="6" stroke-linecap="round"/>`,
    confused: `<path d="M152,104 Q169,95 187,102 M213,118 Q231,112 248,120" fill="none" stroke="#54300F" stroke-width="6" stroke-linecap="round"/>`,
    shocked:  `<path d="M152,102 Q169,92 187,100 M213,100 Q231,92 248,102" fill="none" stroke="#54300F" stroke-width="6" stroke-linecap="round"/><path d="M176,84 Q200,78 224,84" fill="none" stroke="#E8A06A" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>`,
    thinking: `<path d="M152,112 Q169,104 187,110 M213,106 Q231,99 248,108" fill="none" stroke="#54300F" stroke-width="6" stroke-linecap="round"/>`
  }[pose];
  const mouth = {
    happy:    `<path d="M172,161 Q200,192 228,161 Q200,174 172,161Z" fill="#8A3B2A"/><path d="M180,163 Q200,179 220,163 Q200,171 180,163Z" fill="#FFF"/><path d="M188,180 Q200,186 212,180 Q200,176 188,180Z" fill="#D97A6A"/><path d="M166,158 Q162,164 166,169 M234,158 Q238,164 234,169" fill="none" stroke="#D98E55" stroke-width="3" stroke-linecap="round"/>`,
    confused: `<path d="M182,172 Q190,163 198,171 Q206,179 214,168 Q218,164 222,168" fill="none" stroke="#2B1A0C" stroke-width="5.4" stroke-linecap="round"/>`,
    shocked:  `<ellipse cx="200" cy="171" rx="10" ry="13" fill="#8A3B2A"/><ellipse cx="200" cy="178" rx="6" ry="4.4" fill="#D97A6A"/>`,
    thinking: `<path d="M186,172 Q198,178 214,169" fill="none" stroke="#2B1A0C" stroke-width="5.4" stroke-linecap="round"/><circle cx="218" cy="168" r="2.6" fill="#2B1A0C"/>`
  }[pose];
  const cheeks = {
    happy:    `<ellipse cx="156" cy="154" rx="16" ry="11" fill="#F49B7A" opacity=".6"/><ellipse cx="244" cy="154" rx="16" ry="11" fill="#F49B7A" opacity=".6"/>`,
    confused: `<ellipse cx="156" cy="157" rx="12" ry="9" fill="#F49B7A" opacity=".38"/><ellipse cx="244" cy="157" rx="15" ry="10" fill="#F49B7A" opacity=".5"/>`,
    shocked:  `<ellipse cx="156" cy="158" rx="11" ry="8" fill="#F49B7A" opacity=".3"/><ellipse cx="244" cy="158" rx="11" ry="8" fill="#F49B7A" opacity=".3"/>`,
    thinking: `<ellipse cx="156" cy="157" rx="13" ry="9" fill="#F49B7A" opacity=".45"/><ellipse cx="244" cy="157" rx="13" ry="9" fill="#F49B7A" opacity=".45"/>`
  }[pose];

  // ---- hair varieties H7-H12 (fit head: face top y52, ears x141/259 y138, brows y100+) ----
  const hairBase = (d, extra='') => `<path d="${d}" fill="#6E4423" stroke="#4A2A0E" stroke-width="2.4" stroke-linejoin="round"/>${extra}`;
  const shine = d => `<path d="${d}" fill="none" stroke="#A97443" stroke-width="5" stroke-linecap="round" opacity=".45"/>`;
  const strand = d => `<path d="${d}" fill="none" stroke="#54300F" stroke-width="3.2" stroke-linecap="round" opacity=".4"/>`;
  const fadeSide = (d) => `<path d="${d}" fill="#A97443" opacity=".5" stroke="#8A5A33" stroke-width="1.6" stroke-linejoin="round"/>`;
  const hairByStyle = {
    // H7 spiky up: tall soft spikes pointing up, short sides, fringe line above brows
    H7: hairBase(`M140,142 C134,96 140,66 150,46 L157,70 L170,24 L181,56 L197,10 L206,50 L223,16 L229,54 L247,26 L249,62 L264,44 C273,74 271,110 263,144 L253,100 C229,78 183,76 159,96 C149,108 144,124 143,144 Z`,
      shine('M176,52 Q196,34 220,44') + strand('M164,84 Q192,66 226,70') + strand('M232,72 Q248,80 254,96')),
    // H8 middle part curtains: center part, two curtains swooping down both sides, forehead open
    H8: hairBase(`M139,150 C131,68 154,22 200,20 C246,22 269,68 261,150 L246,152 C248,112 234,88 200,70 C166,88 152,112 154,152 Z`,
      `<path d="M200,24 L200,70" stroke="#4A2A0E" stroke-width="3.4" stroke-linecap="round"/>` +
      strand('M188,40 C168,58 158,92 158,130') + strand('M212,40 C232,58 242,92 242,130') +
      shine('M164,52 Q182,36 196,34') + shine('M236,52 Q218,36 204,34')),
    // H9 wavy volume: big soft waves on top, scalloped wavy fringe
    H9: hairBase(`M140,142 C128,86 140,50 166,38 C174,18 200,12 215,26 C237,13 262,31 264,56 C279,74 275,112 264,144 L254,104 Q242,86 228,101 Q214,84 200,99 Q186,84 172,101 Q158,86 148,105 L143,144 Z`,
      shine('M158,58 Q186,34 222,40') + strand('M154,86 Q182,64 216,66') + strand('M220,64 Q244,72 254,90')),
    // H10 undercut: longer swept top, faded shaved sides visible
    H10: `<path d="M142,144 C140,104 146,76 158,60 L164,98 C154,110 149,126 148,146Z" fill="#8A5A33" opacity=".85"/><path d="M258,144 C260,104 254,76 242,60 L236,98 C246,110 251,126 252,146Z" fill="#8A5A33" opacity=".85"/>` +
      hairBase(`M148,104 C144,48 170,18 212,16 C252,14 272,42 266,90 L258,106 C232,78 186,72 160,94 C154,99 150,104 148,104 Z`,
      `<path d="M156,92 C186,56 236,54 262,84 C232,68 188,70 164,98Z" fill="#8A5A33" opacity=".9"/>` +
      shine('M174,42 Q210,26 242,42') + strand('M168,72 Q204,52 246,64')),
    // H11 soft mohawk: wide rounded central crest, faded sides
    H11: `<path d="M142,142 C140,88 152,56 174,42 L177,98 C163,106 151,122 148,144Z" fill="#9C6B3F"/><path d="M258,142 C260,88 248,56 226,42 L223,98 C237,106 249,122 252,144Z" fill="#9C6B3F"/>` +
      hairBase(`M158,114 C152,72 160,42 178,32 C188,22 212,22 222,32 C240,42 248,72 242,114 C222,94 178,94 158,114 Z`,
      shine('M180,50 Q200,38 220,48') + strand('M176,80 Q200,64 226,76') + strand('M180,96 Q200,86 222,94')),
    // H12 slick back: smooth swept-back hair, higher hairline, neat sides, no fringe
    H12: hairBase(`M142,136 C134,64 158,24 204,22 C250,20 272,58 266,112 L260,138 L252,84 C228,58 182,56 157,80 C149,94 145,114 144,138 Z`,
      strand('M164,70 C180,46 206,34 234,40') + strand('M180,72 C194,50 216,42 240,48') +
      strand('M200,72 C210,54 226,46 244,50') + shine('M168,50 Q200,32 236,42'))
  };
  const hair = hairByStyle[hairStyle] || hairByStyle.H7;

  const head = `<g transform="rotate(${happy ? -2 : pose === 'confused' ? -5 : pose === 'thinking' ? 3 : 0} 200 180)">
      <circle cx="141" cy="138" r="15" fill="#FFC794" stroke="#E8A06A" stroke-width="2"/><path d="M137,131 Q144,138 137,146" fill="none" stroke="#E8A06A" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
      <circle cx="259" cy="138" r="15" fill="#FFC794" stroke="#E8A06A" stroke-width="2"/><path d="M263,131 Q256,138 263,146" fill="none" stroke="#E8A06A" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
      <path d="M200,52 C242,52 260,84 258,122 C256,156 240,188 200,190 C160,188 144,156 142,122 C140,84 158,52 200,52Z" fill="#FFC794" stroke="#E8A06A" stroke-width="2.2"/>
      ${cheeks}
      ${brows}${eye(169)}${eye(231)}
      <path d="M202,147 L197,159 Q200,163 205,161" fill="none" stroke="#D98E55" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${freck([[178,155],[188,159],[212,159],[222,155]],2.3,.8)}
      ${mouth}
      ${hair}
    </g>`;

  const neck = `<path d="M183,158 L217,158 L219,208 Q200,220 181,208Z" fill="url(#${g('skin')})"/>
    <path d="M183,158 L217,158 L218,182 Q200,194 182,182Z" fill="#E08E52" opacity=".8"/>`;

  const extras = {
    confused: `<text x="322" y="120" font-family="Arial" font-size="64" font-weight="900" fill="#E9B84C">?</text>`,
    shocked: `<path d="M104,66 L122,92 M296,66 L278,92 M200,34 L200,58" stroke="#F0525B" stroke-width="9" stroke-linecap="round"/>`,
    thinking: `<circle cx="296" cy="96" r="9" fill="#DCE9F5"/><circle cx="322" cy="70" r="14" fill="#DCE9F5"/><circle cx="354" cy="38" r="20" fill="#DCE9F5" opacity=".92"/>`,
    happy: `<path d="M330,120 L338,142 L361,143 L343,157 L349,180 L330,166 L311,180 L317,157 L299,143 L322,142Z" fill="#E9B84C" stroke="#B98A2E" stroke-width="3" stroke-linejoin="round"/>`
  }[pose];

  const cheekHands = pose === 'shocked'
    ? handOpen(131, 174, -20, -1) + handOpen(269, 174, 20, 1) : '';
  const chinHand = pose === 'thinking' ? handFist(240, 196, 18, 1) : '';

  return `<svg viewBox="0 0 400 860" shape-rendering="geometricPrecision" stroke-linejoin="round" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Code Sam v15 hair ${hairStyle} ${pose}">
    ${defs}
    <ellipse cx="200" cy="830" rx="124" ry="18" fill="url(#${g('shadow')})"/>
    ${armsBack}
    ${shoe(1)}${shoe(-1)}
    ${legs}
    ${torso}
    ${armsMid}
    ${neck}
    ${head}
    ${armsFront}
    ${cheekHands}${chinHand}
    ${extras}
  </svg>`;
}
if (typeof module !== 'undefined') module.exports = { samV15SVG, SAM_HAIR_STYLES_V15 };

