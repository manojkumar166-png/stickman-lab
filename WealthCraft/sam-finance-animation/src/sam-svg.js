// Locked WealthCraft Sam, rebuilt as a nested joint rig.
// Identity source: our H12 slick-back professional-blazer Sam (sam-v15.js).
// Local character space is 400 x 860; the stage is 1080 x 1350.
export function stageMarkup(uid = 'sam') {
  return `
  <svg data-part="stage" viewBox="0 0 1080 1350" xmlns="http://www.w3.org/2000/svg"
       role="img" aria-label="WealthCraft code Sam animation stage"
       shape-rendering="geometricPrecision" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#102A4C"/><stop offset=".55" stop-color="#0B1E38"/><stop offset="1" stop-color="#071426"/>
      </linearGradient>
      <radialGradient id="${uid}-glow" cx=".5" cy=".38" r=".65">
        <stop offset="0" stop-color="#2A4A7F" stop-opacity=".75"/><stop offset="1" stop-color="#2A4A7F" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-skin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#FFD9B0"/><stop offset=".55" stop-color="#FFC794"/><stop offset="1" stop-color="#F7AE74"/>
      </linearGradient>
      <linearGradient id="${uid}-blazer" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2A4A7F"/><stop offset=".5" stop-color="#1D3866"/><stop offset="1" stop-color="#13294D"/>
      </linearGradient>
      <linearGradient id="${uid}-trousers" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#4A5568"/><stop offset=".5" stop-color="#374151"/><stop offset="1" stop-color="#232B36"/>
      </linearGradient>
      <linearGradient id="${uid}-shoe" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#A97443"/><stop offset="1" stop-color="#6E4423"/>
      </linearGradient>
      <radialGradient id="${uid}-shadow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1080" height="1350" fill="url(#${uid}-bg)"/>
    <rect width="1080" height="1350" fill="url(#${uid}-glow)"/>
    <g opacity=".16" stroke="#7FB2E5" stroke-width="2">
      ${Array.from({length:9},(_,i)=>`<path d="M${i*135} 0 V1350"/>`).join('')}
      ${Array.from({length:11},(_,i)=>`<path d="M0 ${i*135} H1080"/>`).join('')}
    </g>
    <circle cx="880" cy="210" r="150" fill="none" stroke="#E9B84C" stroke-width="3" opacity=".22"/>
    <circle cx="150" cy="1120" r="190" fill="none" stroke="#7FB2E5" stroke-width="3" opacity=".14"/>
    <ellipse cx="540" cy="1215" rx="470" ry="62" fill="#000" opacity=".22"/>
    <g data-part="propBack"></g>
    ${characterMarkup(uid)}
    <g data-part="propFront"></g>
    <g data-part="effects"></g>
  </svg>`;
}

function sleeve(x2, y2, width = 44) {
  return `<line x1="0" y1="0" x2="${x2}" y2="${y2}" stroke="#0E1E38" stroke-width="${width+8}"/>
    <line x1="0" y1="0" x2="${x2}" y2="${y2}" stroke="url(#SAMUID-blazer)" stroke-width="${width}"/>
    <line x1="-6" y1="-4" x2="${x2-6}" y2="${y2-4}" stroke="#7FB2E5" stroke-width="6" opacity=".3"/>`;
}
function arm(side, uid) {
  const s = side === 'left' ? -1 : 1;
  const elbowX = 26 * s, wristX = 2 * s;
  return `<g data-part="${side}UpperArm" transform="translate(${70*s} -211)">
    ${sleeve(elbowX, 112).replaceAll('SAMUID', uid)}
    <circle cx="${elbowX}" cy="112" r="21" fill="url(#${uid}-blazer)"/>
    <path d="M${elbowX-14},120 Q${elbowX},127 ${elbowX+14},120" fill="none" stroke="#12263F" stroke-width="3.4" opacity=".6"/>
    <g data-part="${side}Forearm" transform="translate(${elbowX} 112)">
      ${sleeve(wristX, 82, 40).replaceAll('SAMUID', uid)}
      <g transform="translate(${wristX} 68) rotate(${s * -2})">
        <rect x="-24" y="-11" width="48" height="22" rx="9" fill="#162E52"/>
        <path d="M-14,-10 V10 M0,-11 V11 M14,-10 V10" stroke="#2A4A7F" stroke-width="3"/>
      </g>
      <g data-part="${side}Hand" transform="translate(${wristX} 82)">
        <g data-hand-layer="back"></g><g data-hand-layer="prop"></g><g data-hand-layer="front"></g>
      </g>
    </g>
  </g>`;
}
function leg(side, uid) {
  const s = side === 'left' ? -1 : 1;
  const hipX = side === 'left' ? 164 : 236;
  return `<g data-part="${side}Thigh" transform="translate(${hipX} 455)">
    <path d="M-31,-10 L31,-10 L25,168 L-23,168Z" fill="url(#${uid}-trousers)" stroke="#1F2937" stroke-width="3"/>
    <path d="M${14*s},8 L${10*s},158" stroke="#9AA7B5" stroke-width="6" opacity=".45" fill="none"/>
    <path d="M${-24*s},20 L${-18*s},158" stroke="#CBD5E1" stroke-width="2.2" stroke-dasharray="7 6" opacity=".7" fill="none"/>
    <g data-part="${side}Shin" transform="translate(${-4*s} 165)">
      <path d="M-24,-8 L24,-8 L21,168 L-21,168Z" fill="url(#${uid}-trousers)" stroke="#1F2937" stroke-width="3"/>
      <path d="M${12*s},6 L${9*s},156" stroke="#9AA7B5" stroke-width="5" opacity=".4" fill="none"/>
      <path d="M-20,146 Q0,138 20,146" fill="none" stroke="#1F2937" stroke-width="3" opacity=".65"/>
      <g data-part="${side}Foot" transform="translate(${4*s} 166)">
        <g transform="scale(${s} 1)">
          <path d="M-18,-8 L26,-8 L29,14 Q33,32 12,36 L-66,38 Q-88,38 -82,20 Q-77,4 -50,0 Q-28,-3 -18,-8Z"
                fill="url(#${uid}-shoe)" stroke="#54300F" stroke-width="3"/>
          <path d="M-76,26 Q-24,34 28,26 L28,34 Q-24,42 -72,36Z" fill="#54300F"/>
          <path d="M-36,6 L-18,14 M-24,2 L-6,10 M-12,-1 L4,6" stroke="#54300F" stroke-width="4"/>
          <path d="M-60,22 Q-34,16 -4,20" fill="none" stroke="#C89B6A" stroke-width="5"/>
        </g>
      </g>
    </g>
  </g>`;
}
function eye(side) {
  const x = side === 'left' ? -31 : 31;
  return `<g data-part="${side}Eye" transform="translate(${x} -67)">
    <ellipse data-eye="white" cx="0" cy="0" rx="10" ry="12" fill="#fff"/>
    <g data-eye="pupil" transform="translate(0 0)">
      <ellipse data-eye="pupilShape" cx="0" cy="0" rx="5.5" ry="7.5" fill="#2B1A0C"/>
      <circle cx="2.2" cy="-3" r="2.2" fill="#fff"/>
    </g>
    <path data-eye="lid" d="M-13,0 Q0,-4 13,0 L13,24 Q0,29 -13,24Z" fill="#FFC794"
          transform="translate(0 -12) scale(1 0.05)"/>
    <path d="M-11,-9 Q0,-15 11,-9" fill="none" stroke="#D98E55" stroke-width="2.4" opacity=".8"/>
  </g>`;
}

export function characterMarkup(uid = 'sam') {
  return `<g data-part="root" transform="translate(300 340) scale(1.02 1.02)">
    <ellipse data-part="shadow" cx="200" cy="830" rx="124" ry="18" fill="url(#${uid}-shadow)"/>
    ${leg('left', uid)}${leg('right', uid)}
    <g data-part="torso" transform="translate(200 455)">
      <path d="M-42,-259 Q-76,-251 -86,-215 Q-92,-119 -76,-31 L76,-31 Q92,-119 86,-215 Q76,-251 42,-259 Q26,-231 0,-229 Q-26,-231 -42,-259Z"
            fill="url(#${uid}-blazer)" stroke="#0E1E38" stroke-width="3.5"/>
      <path d="M-32,-253 L0,-155 L32,-253 Q18,-233 0,-231 Q-18,-233 -32,-253Z" fill="#fff"/>
      <path d="M-32,-253 L0,-155 L-14,-31 L-62,-31 Q-72,-135 -60,-223Z" fill="url(#${uid}-blazer)"/>
      <path d="M32,-253 L0,-155 L14,-31 L62,-31 Q72,-135 60,-223Z" fill="url(#${uid}-blazer)"/>
      <path d="M-32,-253 L0,-155 L-18,-169 L-44,-231Z" fill="#162E52"/>
      <path d="M32,-253 L0,-155 L18,-169 L44,-231Z" fill="#162E52"/>
      <path d="M-32,-253 L-14,-227 L0,-241 L14,-227 L32,-253 L18,-259 Q0,-245 -18,-259Z" fill="#E8EEF5"/>
      <circle cx="0" cy="-133" r="3.4" fill="#CBD5E1"/><circle cx="0" cy="-101" r="3.4" fill="#CBD5E1"/>
      <path d="M38,-155 L62,-155 L58,-133 L42,-133Z" fill="#E9B84C"/>
      <path d="M-74,-205 Q-82,-115 -72,-39" fill="none" stroke="#7FB2E5" stroke-width="8" opacity=".35"/>
      <path d="M74,-205 Q82,-115 72,-39" fill="none" stroke="#0E1E38" stroke-width="9" opacity=".45"/>
      <path d="M-80,-31 L80,-31 L78,-9 L-78,-9Z" fill="#13294D"/>
      <path d="M-68,-9 L68,-9 L68,9 L-68,9Z" fill="#54300F"/>
      <path d="M-68,-9 L68,-9 L68,-3 L-68,-3Z" fill="#7A4A21"/>
      <rect x="-14" y="-8" width="28" height="16" rx="3" fill="none" stroke="#E9B84C" stroke-width="4"/>
      <g data-part="neck">
        <path d="M-17,-297 L17,-297 L19,-247 Q0,-235 -19,-247Z" fill="url(#${uid}-skin)"/>
        <path d="M-17,-297 L17,-297 L18,-273 Q0,-261 -18,-273Z" fill="#E08E52" opacity=".8"/>
      </g>
      ${arm('left', uid)}${arm('right', uid)}
      <g data-part="head" transform="translate(0 -250)">
        <circle cx="-59" cy="-67" r="15" fill="#FFC794" stroke="#E8A06A" stroke-width="2"/>
        <path d="M-63,-74 Q-56,-67 -63,-59" fill="none" stroke="#E8A06A" stroke-width="2.4" opacity=".75"/>
        <circle cx="59" cy="-67" r="15" fill="#FFC794" stroke="#E8A06A" stroke-width="2"/>
        <path d="M63,-74 Q56,-67 63,-59" fill="none" stroke="#E8A06A" stroke-width="2.4" opacity=".75"/>
        <path d="M0,-153 C42,-153 60,-121 58,-83 C56,-49 40,-17 0,-15 C-40,-17 -56,-49 -58,-83 C-60,-121 -42,-153 0,-153Z"
              fill="#FFC794" stroke="#E8A06A" stroke-width="2.2"/>
        <g data-part="cheeks" opacity=".5">
          <ellipse cx="-44" cy="-51" rx="15" ry="10" fill="#F49B7A"/>
          <ellipse cx="44" cy="-51" rx="15" ry="10" fill="#F49B7A"/>
        </g>
        <g data-part="eyebrows"></g>
        ${eye('left')}${eye('right')}
        <path d="M2,-58 L-3,-46 Q0,-42 5,-44" fill="none" stroke="#D98E55" stroke-width="4.2"/>
        <g fill="#C47B4A" opacity=".8">
          <circle cx="-22" cy="-50" r="2.3"/><circle cx="-12" cy="-46" r="2.3"/>
          <circle cx="12" cy="-46" r="2.3"/><circle cx="22" cy="-50" r="2.3"/>
        </g>
        <g data-part="mouth"></g>
        <g data-part="hair">
          <path d="M-58,-69 C-66,-141 -42,-181 4,-183 C50,-185 72,-147 66,-93 L60,-67 L52,-121 C28,-147 -18,-149 -43,-125 C-51,-111 -55,-91 -56,-67Z"
                fill="#6E4423" stroke="#4A2A0E" stroke-width="2.4"/>
          <path d="M-36,-135 C-20,-159 6,-171 34,-165 M-20,-133 C-6,-155 16,-163 40,-157 M0,-133 C10,-151 26,-159 44,-155"
                fill="none" stroke="#54300F" stroke-width="3.2" opacity=".4"/>
          <path d="M-32,-155 Q0,-173 36,-163" fill="none" stroke="#A97443" stroke-width="5" opacity=".45"/>
        </g>
      </g>
    </g>
  </g>`;
}
export function createSamSVG(uid = 'sam') { return stageMarkup(uid); }
