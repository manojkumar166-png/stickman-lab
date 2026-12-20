// 200 scene definitions: name | action | expression | prop | side | variant.
// The builder in sam-scenes.js turns each row into its own timed timeline;
// seed-derived position/timing/ease/prop-motion make every scene distinct.
const ROWS = {
  peeking: [
    'Left Edge Peek|peek-left|curious||right','Right Edge Peek|peek-right|curious||left',
    'Top Edge Peek|peek-top|curious|chart|right','Bottom Edge Peek|peek-bottom|happy||right',
    'Top Left Corner Peek|peek-top-left|curious||right','Top Right Corner Peek|peek-top-right|curious||left',
    'Bottom Left Corner Peek|peek-bottom-left|happy||right','Bottom Right Corner Peek|peek-bottom-right|happy||left',
    'Peek Behind Chart|peek-behind|curious|chart|right','Peek Behind Bank|peek-behind|confident|bank|right',
    'Peek Behind Credit Card|peek-behind|curious|credit-card|right','Peek Behind Phone|peek-behind|curious|phone|right',
    'Peek Behind Laptop|peek-behind|thinking|laptop|right','Peek Behind Bills|peek-behind|concerned|bills|right',
    'Peek Behind Piggy Bank|peek-behind|happy|piggy-bank|right','Peek Behind Safe|peek-behind|confident|safe|right',
    'Peek Behind Door|peek-behind|curious|door|right','Peek Through Doorway|peek-doorway|curious|door|right',
    'Peek Behind Percentage Bar|peek-behind|serious|percentage|right','Pop Up From Chart Panel|peek-pop|excited|chart|right'
  ],
  movement: [
    'Walk In From Left|walk-in|confident||right','Walk In From Right|walk-in-left|happy||left',
    'Walk Toward Chart|walk-to|confident|chart|right','Walk Toward Bank|walk-to|confident|bank|right',
    'Walk Toward ATM|walk-to|serious|atm|right','Walk Toward House|walk-to|proud|house|right',
    'Walk Toward Car|walk-to|confident|car|right','Walk Across Timeline|walk-to|curious|timeline|right',
    'Run Into Frame|run-in|excited||right','Run Out Of Frame|run-out|shocked||right',
    'Walk Away Disappointed|walk-away|disappointed||right','Walk Away Confidently|walk-away|proud||right',
    'Drop In From Top|enter-top|surprised||right','Rise From Bottom|enter-bottom|happy||right',
    'Slide In From Left|enter-slide|confident||right','Slide Out To Right|exit-slide|smiling||right',
    'Turn Around|turn|curious||right','Turn And Point|turn-point|confident|chart|left',
    'Sudden Stop|stop-walk|surprised|target|right','Walk Toward Camera|walk-camera|confident||right'
  ],
  poses: [
    'Neutral Standing|pose:neutral|smiling||right','Hands On Hips|pose:hands-hips|confident||right',
    'Folded Arms|pose:folded|serious||right','Hands Together|pose:hands-together|relieved||right',
    'One Hand Raised|pose:raised|excited||right','Sitting On Chair|sit|smiling|chair|right',
    'Sitting At Desk|sit-desk|serious|desk|right','Thinking While Sitting|sit-think|thinking|chair|right',
    'Sitting Checking Phone|sit-phone|curious|phone|right','Leaning Forward|pose:lean-forward|curious|chart|right',
    'Leaning Back Surprised|pose:lean-back|surprised|chart|right','Crouching By Piggy Bank|crouch|curious|piggy-bank|right',
    'Kneeling By Savings Jar|kneel|happy|jar|right','Sitting On Money Stack|sit-money|proud|cash|right',
    'Sitting Outside Bank|sit|relieved|bank|right','Sitting In Car|sit-car|confident|car|right',
    'Standing Beside Car|present|proud|car|right','Standing Beside House|present|proud|house|right',
    'Standing Beside Bank|present|confident|bank|right','Standing Beside Timeline|present|curious|timeline|right'
  ],
  gestures: [
    'Wave Hello|wave|happy||right','Wave Goodbye|wave|smiling||left',
    'Point Left|point-left|confident|chart|left','Point Right|point|confident|chart|right',
    'Point Up|point-up|excited|arrow|right','Point Down At Number|point-down|serious|percentage|right',
    'Point At Viewer|point-viewer|confident||right','Point At Chart Peak|point|excited|chart|right',
    'Point At Chart Decline|point|concerned|chart|right|falling','Open Palm Present|present|confident|target|right',
    'Explain With Both Hands|explain-both|confident|chart|right','Count One|count|serious||right|1',
    'Count Two|count|serious||right|2','Count Three|count|happy||right|3',
    'Count Four|count|confident||right|4','Count Five|count|excited||right|5',
    'Pinch Small Amount|pinch|serious|coin|right','OK Gesture|ok|happy||right',
    'Thumbs Up|thumbs-up|proud||right','Thumbs Down|thumbs-down|disappointed||right',
    'Stop Gesture|stop|serious|shield|right','Warning Point|warning|concerned|bills|right',
    'Shrug|shrug|curious||right','Hands Spread Wide|explain-both|excited|coins|right',
    'Hands Close Together|pose:hands-together|thinking||right','Compare Two Choices|compare|curious|bars|right',
    'Present Left Option|present-left|confident|bank|left','Present Right Option|present|confident|house|right',
    'Finish Explanation|explain|relieved|checklist|right','Final Point|point|proud|target|right'
  ],
  expressions: [
    'Natural Blink|blink|smiling||right','Slow Blink|blink-slow|relieved||right',
    'Wink|wink|happy||right','Small Smile|expression|smiling||right',
    'Big Smile|expression|happy||right','Shock Reaction|react|shocked|bills|right',
    'Surprised Brows|react|surprised|phone|right','Thinking Face|think|thinking||right',
    'Concerned Face|expression|concerned|document|right','Worried Face|expression|worried|bills|right',
    'Relieved Face|expression|relieved|shield|right','Disappointed Face|expression|disappointed|wallet|right',
    'Proud Face|expression|proud|target|right','Excited Face|react|excited|coins|right',
    'Serious Face|expression|serious|tax|right','Curious Head Tilt|expression|curious|magnifier|right',
    'Look Left|look-left|curious|chart|left','Look Right|look-right|curious|chart|right',
    'Look Up|look-up|thinking|arrow|right','Confident Face|expression|confident|bank|right'
  ],
  banking: [
    'Hold Credit Card|hold|confident|credit-card|right','Show Credit Card|hold-up|proud|credit-card|right',
    'Swipe Card At Terminal|swipe|serious|credit-card|right','Contactless Tap|tap-card|happy|debit-card|right',
    'Insert ATM Card|atm-card|serious|atm|right','Remove ATM Card|atm-card|relieved|atm|right',
    'Open Wallet|inspect|curious|wallet|right','Empty Wallet|hold|disappointed|wallet|right|empty',
    'Count Cash|count-cash|happy|cash|right','Receive Cash|receive|excited|cash|right',
    'Deposit Cash|deposit|confident|bank|right','Withdraw Cash|withdraw|happy|atm|right',
    'Read Bank Statement|inspect|serious|statement|right','Sign Document|write|serious|document|right',
    'Approval Reaction|celebrate|excited|checklist|right','Rejection Reaction|react|disappointed|document|right',
    'Deposit Check|deposit-check|confident|check|right','Show Receipt|hold-up|relieved|receipt|right',
    'Compare Bank Balances|compare|curious|bars|right','Lock Account|lock|confident|lock|right'
  ],
  money: [
    'Hold Dollar Bill|hold|happy|cash|right','Hold Money Stack|hold-up|proud|cash|right',
    'Coin Into Piggy Bank|coin-piggy|happy|piggy-bank|right','Shake Piggy Bank|shake-prop|curious|piggy-bank|right',
    'Savings Jar|present|happy|jar|right','Empty Savings Jar|present|disappointed|jar|right|empty',
    'Unpaid Bill Reaction|react|worried|bills|right','Stack Of Bills|present|concerned|bills|right',
    'Pay A Bill|pay-bill|relieved|bills|right','Celebrate Bill Paid|celebrate|excited|receipt|right',
    'Read Loan Contract|inspect|serious|loan|right','Compare Loan Options|compare|curious|bars|right',
    'Calculate Loan Payment|calculator|serious|calculator|right','High Interest Reaction|react|shocked|loan|right',
    'Compound Interest Growth|chart-grow|excited|chart|right','Emergency Fund|present|confident|shield|right',
    'Open Safe|safe-open|curious|safe|right','Deposit Money In Safe|safe-deposit|confident|safe|right',
    'Lock Safe|lock|proud|safe|right','Savings Target Celebration|celebrate|proud|target|right'
  ],
  devices: [
    'Hold Smartphone|hold|serious|phone|right','Scroll Banking App|scroll-phone|curious|phone|right',
    'Tap Balance On Phone|tap|curious|phone|right','Swipe Phone Screen|scroll-phone|serious|phone|right',
    'Phone Notification|react|surprised|phone|right','Low Balance Reaction|react|worried|phone|right',
    'Incoming Payment|celebrate|happy|phone|right','Type On Laptop|type|confident|laptop|right',
    'Open Laptop|laptop-open|curious|laptop|right','Close Laptop|laptop-close|relieved|laptop|right',
    'Point At Laptop|point|confident|laptop|right','Use Calculator|calculator|serious|calculator|right',
    'Hold Calculator|hold-up|confident|calculator|right','Write In Notebook|write|thinking|notebook|right',
    'Show Calendar|present|serious|calendar|right','Circle Due Date|tap|serious|calendar|right',
    'Point At Deadline|point|concerned|calendar|right','Magnifying Glass Check|inspect|curious|magnifier|right',
    'Read Financial Report|inspect|serious|report|right','Place Report On Desk|place-report|confident|report|right'
  ],
  investing: [
    'Rising Investment Chart|chart-grow|excited|chart|right','Falling Investment Chart|chart-fall|concerned|chart|right|falling',
    'Follow Rising Line|follow-chart|curious|chart|right','Portfolio Celebration|celebrate|excited|chart|right',
    'Market Crash Reaction|react|shocked|chart|right|falling','Climb Investment Ladder|climb|confident|steps|right',
    'Walk Investment Timeline|walk-to|curious|timeline|right','Stocks Versus Bonds|compare|serious|bars|right',
    'Choose Investment|point|confident|target|right','Reject Risky Investment|stop|serious|shield|right',
    'Diversification Baskets|explain-both|confident|coins|right','Read Tax Document|inspect|serious|tax|right',
    'Calculate Tax Refund|calculator|happy|calculator|right','Tax Bill Reaction|react|worried|tax|right',
    'Tax Deadline|point|serious|calendar|right','Compare Tax Scenarios|compare|curious|bars|right',
    '401k Employer Match|present|excited|briefcase|right','Vesting Timeline|present|confident|timeline|right',
    'Credit Utilization Gauge|present|concerned|gauge|right','Credit Score Meter|present|proud|gauge|right|score'
  ],
  endings: [
    'Open Car Door|car-door|confident|car|right','Enter Car|enter-car|happy|car|right',
    'Drive Car|drive|confident|car|right','Exit Car|exit-car|relieved|car|right',
    'Present House|present|proud|house|right','Rent Versus Buy|compare|curious|house|right',
    'Climb House Steps|climb|happy|steps|right','Open House Door|house-door|excited|door|right',
    'Final Lesson Reveal|final-reveal|confident|checklist|right','CTA Wave And Exit|cta-exit|happy||right'
  ]
};

export const CATEGORIES = Object.freeze([
  ['peeking','Peeking & Revealing'],['movement','Entering, Exiting & Movement'],
  ['poses','Standing, Sitting & Body Poses'],['gestures','Hand Gestures & Explaining'],
  ['expressions','Face, Eyes & Reactions'],['banking','Banking, Cards & Cash'],
  ['money','Money, Bills, Loans & Savings'],['devices','Phone, Laptop & Financial Tools'],
  ['investing','Investing, Tax & Charts'],['endings','Transport, House & Endings']
]);

const EASES = ['power2.inOut','power3.out','sine.inOut','back.out(1.35)'];
const MOTIONS = ['float','pulse','grow','slide-left','shake','slide-right','shrink',null];
let n = 0;
export const SCENE_DATA = [];
for (const [category] of CATEGORIES) {
  for (const row of ROWS[category]) {
    n += 1;
    const [name, action, expression, prop, side, variant] = row.split('|');
    SCENE_DATA.push(Object.freeze({
      id: `SCENE_${String(n).padStart(3,'0')}`,
      number: n, name, category, action, expression,
      prop: prop || null, props: prop ? [prop] : [],
      side: side || 'right', variant: variant || null,
      seed: n,
      duration: 1.7 + ((n * 37) % 10) * 0.11,
      ease: EASES[n % EASES.length],
      propMotion: MOTIONS[n % MOTIONS.length],
      headTilt: ((n * 13) % 9) - 4,
      samX: 250 + ((n * 29) % 5) * 18,
      propX: 735 + ((n * 17) % 5) * 22,
      propY: 590 + ((n * 23) % 5) * 26,
      propScale: 0.92 + ((n * 7) % 4) * 0.09
    }));
  }
}
