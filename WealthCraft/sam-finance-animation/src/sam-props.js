// Editable SVG finance props, centred on (0,0), navy/gold WealthCraft style.
import { initTransform, svgElement } from './sam-geometry.js';

const N = '#16345C', N2 = '#0E1E38', G = '#E9B84C', W = '#F4F8FC', B = '#3977C9',
      GR = '#24A477', R = '#E05252', GRY = '#8FA3B8', BR = '#79543A';
const T = (x, y, s, size = 26, fill = N, weight = 800, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;
const lines = (x, y, widths, gap = 26, color = GRY) =>
  widths.map((w, i) => `<rect x="${x}" y="${y + i * gap}" width="${w}" height="9" rx="4.5" fill="${color}" opacity="${0.85 - i * 0.12}"/>`).join('');
const panel = (w, h, fill = W, stroke = N) =>
  `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="5"/>`;
const coinAt = (x, y, r = 30, label = '$') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${G}" stroke="#B98A2E" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${r*0.72}" fill="none" stroke="#B98A2E" stroke-width="3"/>${T(x, y + r*0.36, label, r, '#7A5510', 900)}`;

export function propMarkup(type, o = {}) {
  const label = o.label || '';
  switch (type) {
    case 'credit-card': case 'debit-card': {
      const debit = type === 'debit-card';
      return `<rect x="-130" y="-82" width="260" height="164" rx="20" fill="${debit ? '#14532D' : N}" stroke="${G}" stroke-width="5"/>
        <rect x="-130" y="-34" width="260" height="30" fill="${G}"/>
        <rect x="-104" y="18" width="46" height="34" rx="7" fill="${G}" stroke="#B98A2E" stroke-width="3"/>
        ${T(-104, -48, debit ? 'DEBIT' : 'CREDIT', 25, W, 900, 'start')}
        ${lines(-42, 28, [118, 86], 24, '#DCE9F5')}
        <circle cx="92" cy="48" r="20" fill="${R}" opacity=".9"/><circle cx="116" cy="48" r="20" fill="${G}" opacity=".85"/>`;
    }
    case 'phone': return `<rect x="-72" y="-142" width="144" height="284" rx="24" fill="${N2}" stroke="${GRY}" stroke-width="5"/>
      <rect x="-58" y="-116" width="116" height="218" rx="10" fill="${W}"/>
      <rect x="-58" y="-116" width="116" height="52" rx="10" fill="${N}"/>${T(0,-82,label||'BALANCE',19,W,900)}
      ${T(0,-18,o.amount||'$800',38,N,900)}${lines(-42,8,[84,64,84],28)}
      <rect x="-42" y="76" width="84" height="30" rx="15" fill="${GR}"/><circle cx="0" cy="124" r="9" fill="${GRY}"/>`;
    case 'wallet': return `<rect x="-128" y="-82" width="256" height="164" rx="24" fill="${BR}" stroke="#4A3025" stroke-width="6"/>
      <path d="M-128,-30 H128" stroke="#4A3025" stroke-width="5"/>
      <rect x="18" y="-34" width="110" height="68" rx="16" fill="#A87951" stroke="#4A3025" stroke-width="4"/>
      <circle cx="104" cy="0" r="10" fill="${G}"/>${o.empty ? T(-52,18,'$0',42,W,900) : coinAt(-58,14,34)}`;
    case 'cash': return `<g transform="rotate(-5)"><rect x="-132" y="-66" width="264" height="132" rx="10" fill="${GR}" stroke="${W}" stroke-width="6"/>
      <rect x="-112" y="-48" width="224" height="96" rx="8" fill="none" stroke="${W}" stroke-width="3" opacity=".7"/>
      ${coinAt(0,0,42)}${T(-96,-30,'100',24,W,900)}${T(96,44,'100',24,W,900)}</g>`;
    case 'coin': return coinAt(0, 0, 78, label || '$');
    case 'coins': return coinAt(-72,42,48)+coinAt(8,52,54)+coinAt(82,38,44)+coinAt(-28,-28,50)+coinAt(52,-34,42);
    case 'check': return `${panel(300,168)}${T(-128,-48,label||'CHECK',24,N,900,'start')}${T(128,-48,'$1,500',28,GR,900,'end')}
      ${lines(-128,-22,[190,230,150],30)}<path d="M58,52 Q84,28 104,52 Q120,70 134,44" fill="none" stroke="${B}" stroke-width="5"/>`;
    case 'receipt': return `<path d="M-82,-140 H82 V126 L62,110 L42,126 L22,110 L2,126 L-18,110 L-38,126 L-58,110 L-82,126Z" fill="${W}" stroke="${N}" stroke-width="5"/>
      ${T(0,-92,label||'RECEIPT',24,N,900)}${lines(-56,-62,[112,92,112,70],30)}${T(0,82,o.amount||'$42.18',34,N,900)}`;
    case 'calculator': return `<rect x="-86" y="-132" width="172" height="264" rx="20" fill="${N2}" stroke="${N}" stroke-width="5"/>
      <rect x="-64" y="-108" width="128" height="52" rx="8" fill="#BDE3D2"/>${T(52,-72,o.amount||'1,240',30,N,900,'end')}
      ${[-44,0,44].map(x=>[-28,24,76].map(y=>`<circle cx="${x}" cy="${y}" r="17" fill="${y===76&&x===44?GR:G}"/>`).join('')).join('')}`;
    case 'laptop': return `<rect x="-140" y="-112" width="280" height="190" rx="14" fill="${N2}" stroke="${N}" stroke-width="5"/>
      <rect x="-122" y="-94" width="244" height="154" rx="8" fill="#DCEDE7"/>
      <path d="M-96,34 L-48,-6 L-8,14 L42,-48 L92,-70" fill="none" stroke="${GR}" stroke-width="9"/>
      ${lines(-96,-72,[92,64],24)}<path d="M-168,92 H168 L132,128 H-132Z" fill="${GRY}" stroke="${N}" stroke-width="5"/>`;
    case 'document': case 'statement': case 'report': case 'notebook': {
      const title = label || (type === 'statement' ? 'STATEMENT' : type === 'report' ? 'REPORT' : type === 'notebook' ? 'NOTES' : 'DOCUMENT');
      return `${panel(220,290)}<rect x="-110" y="-145" width="220" height="58" rx="18" fill="${N}"/>${T(0,-107,title,25,W,900)}
        ${lines(-78,-58,[156,132,156,104,142],34)}
        <circle cx="62" cy="104" r="27" fill="none" stroke="${GR}" stroke-width="6"/><path d="M48,104 L58,114 L78,92" fill="none" stroke="${GR}" stroke-width="7"/>`;
    }
    case 'piggy-bank': return `<ellipse cx="-8" cy="18" rx="126" ry="88" fill="#E99A9C" stroke="#A94F63" stroke-width="6"/>
      <circle cx="104" cy="-6" r="42" fill="#E99A9C" stroke="#A94F63" stroke-width="6"/>
      <ellipse cx="132" cy="4" rx="22" ry="17" fill="#F3B7B9" stroke="#A94F63" stroke-width="4"/>
      <circle cx="92" cy="-24" r="7" fill="${N2}"/><path d="M-52,-62 L-34,-98 L-8,-64Z" fill="#E99A9C" stroke="#A94F63" stroke-width="5"/>
      <rect x="-46" y="-82" width="58" height="10" rx="5" fill="${N2}"/>
      <path d="M-72,94 V124 M58,94 V124" stroke="#A94F63" stroke-width="16"/>
      <path d="M-132,-6 Q-158,-34 -138,-58" fill="none" stroke="#A94F63" stroke-width="7"/>${coinAt(-16,-118,34)}`;
    case 'safe': return `<rect x="-118" y="-128" width="236" height="256" rx="22" fill="${N}" stroke="${G}" stroke-width="6"/>
      <rect x="-88" y="-98" width="176" height="196" rx="16" fill="#1D3866" stroke="${GRY}" stroke-width="4"/>
      <circle cx="0" cy="-6" r="58" fill="#36516E" stroke="${G}" stroke-width="7"/>
      ${[0,60,120,180,240,300].map(a=>`<path d="M0,-6 L${52*Math.cos(a*Math.PI/180)},${-6+52*Math.sin(a*Math.PI/180)}" stroke="${G}" stroke-width="7"/>`).join('')}
      <circle cx="0" cy="-6" r="13" fill="${G}"/>${coinAt(-58,72,26)}${coinAt(52,76,22)}`;
    case 'atm': return `<rect x="-104" y="-168" width="208" height="336" rx="20" fill="${N}" stroke="${GRY}" stroke-width="6"/>
      <rect x="-78" y="-138" width="156" height="104" rx="10" fill="#BDE3D2"/>${T(0,-82,label||'ATM',36,N,900)}${T(0,-48,o.amount||'$800',28,GR,900)}
      <rect x="-78" y="-8" width="104" height="16" rx="8" fill="${N2}"/><rect x="44" y="-14" width="34" height="58" rx="6" fill="${G}"/>
      ${[-52,0,52].map(x=>[42,88].map(y=>`<circle cx="${x}" cy="${y}" r="15" fill="${GRY}"/>`).join('')).join('')}
      <rect x="-68" y="126" width="136" height="22" rx="8" fill="${N2}"/>`;
    case 'bank': return `<path d="M-168,-62 L0,-150 L168,-62Z" fill="${G}" stroke="${N}" stroke-width="6"/>
      <rect x="-150" y="-58" width="300" height="28" fill="${N}"/>
      ${[-118,-42,34,110].map(x=>`<rect x="${x-17}" y="-24" width="34" height="142" fill="${W}" stroke="${GRY}" stroke-width="3"/>`).join('')}
      <rect x="-158" y="118" width="316" height="30" fill="${N}"/>${coinAt(0,-92,34)}${T(0,176,label||'BANK',30,N,900)}`;
    case 'house': return `<rect x="-122" y="-28" width="244" height="168" fill="#E7E1D5" stroke="${N}" stroke-width="6"/>
      <path d="M-152,-28 L0,-142 L152,-28Z" fill="#B75A4A" stroke="${N}" stroke-width="6"/>
      <rect x="-34" y="42" width="68" height="98" fill="${N}"/><circle cx="20" cy="92" r="6" fill="${G}"/>
      <rect x="-96" y="8" width="46" height="46" fill="#BDE3D2" stroke="${N}" stroke-width="4"/>
      <rect x="52" y="8" width="46" height="46" fill="#BDE3D2" stroke="${N}" stroke-width="4"/>`;
    case 'car': return `<path d="M-168,58 L-142,-34 Q-136,-58 -104,-60 L-62,-118 Q-52,-132 -28,-132 H74 Q98,-132 112,-112 L146,-58 Q172,-50 172,-22 V58 Q172,78 150,78 H-146 Q-168,78 -168,58Z" fill="${B}" stroke="${N}" stroke-width="6"/>
      <path d="M-112,-58 L-76,-112 H-8 V-58Z M8,-112 H70 L104,-58 H8Z" fill="#DCE9F5" stroke="${N}" stroke-width="4"/>
      <rect x="-168" y="22" width="340" height="18" fill="${N}" opacity=".35"/>
      <circle cx="-104" cy="80" r="38" fill="${N2}"/><circle cx="-104" cy="80" r="17" fill="${GRY}"/>
      <circle cx="108" cy="80" r="38" fill="${N2}"/><circle cx="108" cy="80" r="17" fill="${GRY}"/>
      <circle cx="150" cy="2" r="13" fill="${G}"/>`;
    case 'calendar': return `${panel(240,250)}<rect x="-120" y="-125" width="240" height="62" rx="18" fill="${R}"/>
      ${T(0,-84,label||'DUE DATE',25,W,900)}${T(0,58,o.day||'15',104,N,900)}
      <circle cx="0" cy="22" r="74" fill="none" stroke="${R}" stroke-width="7" stroke-dasharray="12 9"/>`;
    case 'chart': {
      const falling = o.variant === 'falling';
      const pts = falling ? '-112,-78 -58,-34 -12,-52 44,22 112,82' : '-112,82 -58,34 -12,52 44,-28 112,-88';
      const color = falling ? R : GR;
      return `${panel(300,260)}${T(-128,-96,label||(falling?'DOWN':'GROWTH'),24,N,900,'start')}
        <path d="M-122,96 H126 M-122,96 V-82" stroke="${GRY}" stroke-width="4"/>
        ${[-52,0,52].map(y=>`<path d="M-122,${y} H126" stroke="#DCE9F5" stroke-width="3"/>`).join('')}
        <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="11"/>
        ${pts.split(' ').map(p=>{const [x,y]=p.split(',');return `<circle cx="${x}" cy="${y}" r="10" fill="${W}" stroke="${color}" stroke-width="6"/>`}).join('')}
        ${o.amount ? T(112,120,o.amount,28,color,900,'end') : ''}`;
    }
    case 'bars': return `${panel(300,260)}${T(-128,-96,label||'COMPARE',24,N,900,'start')}
      ${[70,128,96,162].map((h,i)=>`<rect x="${-104+i*58}" y="${96-h}" width="40" height="${h}" rx="8" fill="${[B,GR,G,N][i]}"/>`).join('')}
      <path d="M-122,96 H126" stroke="${GRY}" stroke-width="4"/>`;
    case 'bills': return [-18,0,18].map((r,i)=>`<g transform="translate(${i*18-18} ${i*10-8}) rotate(${r})">${panel(210,270)}<rect x="-105" y="-135" width="210" height="54" rx="18" fill="${R}"/>${T(0,-99,'BILL',25,W,900)}${lines(-72,-48,[144,112,144],34)}${T(0,92,'$'+(120+i*45),38,N,900)}</g>`).join('');
    case 'jar': return `<path d="M-82,-96 H82 L96,92 Q96,128 58,128 H-58 Q-96,128 -96,92Z" fill="#DCE9F5" fill-opacity=".55" stroke="${B}" stroke-width="6"/>
      <rect x="-92" y="-128" width="184" height="34" rx="12" fill="${N}"/>
      ${o.empty ? T(0,34,'$0',48,GRY,900) : coinAt(-38,72,36)+coinAt(38,78,32)+coinAt(0,18,38)}`;
    case 'loan': return `${panel(250,300)}${T(0,-112,label||'LOAN',32,N,900)}${T(0,-58,o.amount||'7.5%',58,R,900)}
      ${lines(-82,-18,[164,128,164],34)}<rect x="-82" y="82" width="164" height="38" rx="19" fill="${G}"/>${T(0,108,'SIGN',22,N2,900)}`;
    case 'tax': return `${panel(230,300)}${T(0,-104,'TAX',52,R,900)}${lines(-78,-58,[156,118,156,96],36)}
      ${T(0,104,o.amount||'$1,240',38,N,900)}`;
    case 'shield': return `<path d="M0,-142 L104,-104 V6 Q92,96 0,142 Q-92,96 -104,6 V-104Z" fill="${B}" stroke="${N}" stroke-width="7"/>
      <path d="M-48,2 L-14,38 L58,-48" fill="none" stroke="${W}" stroke-width="17"/>`;
    case 'target': return [104,76,48].map((r,i)=>`<circle r="${r}" fill="${[R,W,GR][i]}" stroke="${N}" stroke-width="4"/>`).join('')+coinAt(0,0,30);
    case 'key': return `<circle cx="-74" cy="0" r="54" fill="none" stroke="${G}" stroke-width="24"/>
      <path d="M-22,0 H132 M76,0 V48 M118,0 V38" stroke="${G}" stroke-width="24"/>`;
    case 'umbrella': return `<path d="M-150,8 Q0,-150 150,8 Q112,-24 76,8 Q38,-24 0,8 Q-38,-24 -76,8 Q-112,-24 -150,8Z" fill="${B}" stroke="${N}" stroke-width="6"/>
      <path d="M0,4 V104 Q0,140 38,128" fill="none" stroke="${N}" stroke-width="13"/>`;
    case 'briefcase': return `<rect x="-140" y="-76" width="280" height="176" rx="22" fill="${N}" stroke="${G}" stroke-width="6"/>
      <path d="M-52,-76 V-112 H52 V-76" fill="none" stroke="${G}" stroke-width="14"/>
      <path d="M-140,-6 H140" stroke="${G}" stroke-width="10"/><rect x="-26" y="-28" width="52" height="44" rx="8" fill="${G}"/>`;
    case 'clock': return `<circle r="118" fill="${W}" stroke="${N}" stroke-width="10"/>
      ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${96*Math.sin(a)},${-96*Math.cos(a)} L${106*Math.sin(a)},${-106*Math.cos(a)}" stroke="${GRY}" stroke-width="5"/>`}).join('')}
      <path d="M0,0 V-70 M0,0 L52,34" stroke="${GR}" stroke-width="11"/><circle r="11" fill="${N}"/>`;
    case 'gift': return `<rect x="-104" y="-38" width="208" height="148" fill="${R}" stroke="${N}" stroke-width="6"/>
      <rect x="-122" y="-78" width="244" height="48" fill="${G}" stroke="${N}" stroke-width="6"/>
      <rect x="-16" y="-78" width="32" height="188" fill="${G}"/>
      <path d="M0,-78 C-86,-150 -104,-66 0,-70 C104,-150 86,-66 0,-78" fill="none" stroke="${G}" stroke-width="15"/>`;
    case 'arrow': return `<path d="M-130,42 L54,-62 M-6,-72 H66 V0" fill="none" stroke="${o.variant==='down'?R:GR}" stroke-width="26"/>`;
    case 'gauge': {
      const pct = Math.max(0, Math.min(100, o.percent ?? 72));
      const a = Math.PI * (1 - pct / 100);
      const x = 104 * Math.cos(a), y = -104 * Math.sin(a);
      return `<path d="M-124,62 A132,132 0 0 1 124,62" fill="none" stroke="#DCE9F5" stroke-width="34"/>
        <path d="M-124,62 A132,132 0 0 1 ${124*Math.cos(Math.PI*(1-pct/100))},${62-132*Math.sin(Math.PI*(1-pct/100))}" fill="none" stroke="${pct>75?R:GR}" stroke-width="34"/>
        <path d="M0,62 L${x*0.82},${62+y*0.82}" stroke="${G}" stroke-width="10"/><circle cy="62" r="15" fill="${G}"/>
        ${T(0,128,label||(pct+'%'),42,W,900)}`;
    }
    case 'door': return `<rect x="-92" y="-168" width="184" height="336" rx="12" fill="#7A4A21" stroke="${N}" stroke-width="7"/>
      <rect x="-62" y="-132" width="124" height="112" rx="8" fill="none" stroke="#54300F" stroke-width="6"/>
      <rect x="-62" y="8" width="124" height="112" rx="8" fill="none" stroke="#54300F" stroke-width="6"/>
      <circle cx="62" cy="0" r="11" fill="${G}"/>`;
    case 'steps': return [0,1,2,3].map(i=>`<rect x="${-150+i*76}" y="${92-i*58}" width="150" height="${44+i*58}" fill="${[N,B,GR,G][i]}" stroke="${N2}" stroke-width="4"/>`).join('')
      + T(112,-118,label||'$600',34,G,900);
    case 'timeline': return `<path d="M-150,0 H150" stroke="${GRY}" stroke-width="9"/>
      ${[-120,-40,40,120].map((x,i)=>`<circle cx="${x}" cy="0" r="24" fill="${[B,GR,G,N][i]}" stroke="${W}" stroke-width="6"/>${T(x,62,['Y1','Y2','Y3','Y4'][i],24,W,900)}`).join('')}
      ${coinAt(120,-64,32)}`;
    case 'magnifier': return `<circle cx="-28" cy="-28" r="92" fill="#DCE9F5" fill-opacity=".45" stroke="${N}" stroke-width="14"/>
      <path d="M42,42 L128,128" stroke="${BR}" stroke-width="30"/>${T(-28,-12,label||'$',64,N,900)}`;
    case 'terminal': return `<rect x="-76" y="-132" width="152" height="264" rx="22" fill="${N2}" stroke="${GRY}" stroke-width="6"/>
      <rect x="-54" y="-106" width="108" height="78" rx="10" fill="#BDE3D2"/>${T(0,-58,o.amount||'$42',34,N,900)}
      <path d="M-54,2 H54" stroke="${G}" stroke-width="10"/>
      ${[-36,0,36].map(x=>[44,88].map(y=>`<circle cx="${x}" cy="${y}" r="14" fill="${GRY}"/>`).join('')).join('')}`;
    case 'pen': return `<g transform="rotate(38)"><rect x="-13" y="-118" width="26" height="196" rx="12" fill="${N}"/><path d="M-13,78 L0,124 L13,78Z" fill="${G}"/><rect x="-13" y="-118" width="26" height="34" fill="${G}"/></g>`;
    case 'chair': return `<rect x="-92" y="-128" width="184" height="168" rx="24" fill="${N}" stroke="${B}" stroke-width="6"/>
      <rect x="-112" y="34" width="224" height="42" rx="18" fill="${B}"/>
      <path d="M-84,76 V150 M84,76 V150" stroke="${GRY}" stroke-width="14"/>`;
    case 'desk': return `<rect x="-168" y="-28" width="336" height="34" rx="12" fill="${BR}"/>
      <path d="M-132,6 V138 M132,6 V138" stroke="#54300F" stroke-width="20"/>`;
    case 'percentage': return `${panel(320,190)}${T(0,34,label||'80%',92,R,900)}
      <rect x="-132" y="58" width="264" height="24" rx="12" fill="#DCE9F5"/><rect x="-132" y="58" width="${264*(o.percent??80)/100}" height="24" rx="12" fill="${R}"/>`;
    case 'lock': return `<rect x="-82" y="-24" width="164" height="142" rx="24" fill="${G}" stroke="${N}" stroke-width="7"/>
      <path d="M-48,-24 V-72 Q0,-126 48,-72 V-24" fill="none" stroke="${GRY}" stroke-width="22"/>
      <circle cy="34" r="20" fill="${N}"/><path d="M0,44 V78" stroke="${N}" stroke-width="14"/>`;
    case 'checklist': return `${panel(230,300)}${T(0,-112,label||'CHECKLIST',25,N,900)}
      ${[-58,0,58].map(y=>`<rect x="-82" y="${y-18}" width="36" height="36" rx="8" fill="none" stroke="${GR}" stroke-width="5"/><path d="M-74,${y} L-64,${y+10} L-50,${y-12}" fill="none" stroke="${GR}" stroke-width="6"/>`).join('')}
      ${lines(-28,-66,[104,84,104],58)}`;
    default: return coinAt(0, 0, 72, label || '$');
  }
}

export const PROP_TYPES = Object.freeze([
  'credit-card','debit-card','phone','wallet','cash','coin','coins','check','receipt',
  'calculator','laptop','document','statement','report','notebook','piggy-bank','safe',
  'atm','bank','house','car','calendar','chart','bars','bills','jar','loan','tax','shield',
  'target','key','umbrella','briefcase','clock','gift','arrow','gauge','door','steps',
  'timeline','magnifier','terminal','pen','chair','desk','percentage','lock','checklist'
]);

export function createProp(type, options = {}) {
  const g = svgElement('g', { 'data-prop': type, class: 'sam-prop' });
  g.innerHTML = propMarkup(type, options);
  initTransform(g, options.x ?? 760, options.y ?? 620, {
    r: options.rotation || 0,
    sx: options.scale ?? 1,
    sy: options.scale ?? 1,
    opacity: options.opacity ?? 0
  });
  g._propOptions = options;
  g._base = { x: g._sam.x, y: g._sam.y, sx: g._sam.sx };
  return g;
}
const maker = type => (options = {}) => createProp(type, options);
export const createCreditCard = maker('credit-card');
export const createDebitCard = maker('debit-card');
export const createPhone = maker('phone');
export const createWallet = maker('wallet');
export const createCash = maker('cash');
export const createCoin = maker('coin');
export const createCheck = maker('check');
export const createReceipt = maker('receipt');
export const createCalculator = maker('calculator');
export const createLaptop = maker('laptop');
export const createDocument = maker('document');
export const createPiggyBank = maker('piggy-bank');
export const createSafe = maker('safe');
export const createATM = maker('atm');
export const createBank = maker('bank');
export const createHouse = maker('house');
export const createCar = maker('car');
export const createCalendar = maker('calendar');
export const createChart = maker('chart');
export const createBills = maker('bills');
