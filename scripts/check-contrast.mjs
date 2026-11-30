// Lightweight WCAG contrast spot check of selected EduTrack text colors.
// Not a full accessibility audit; use Lighthouse + WAVE + manual testing too.
function channel(hex){const c=parseInt(hex,16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;}
function luminance(color){const hex=color.replace('#','');const r=channel(hex.slice(0,2)),g=channel(hex.slice(2,4)),b=channel(hex.slice(4,6));return .2126*r+.7152*g+.0722*b;}
function ratio(a,b){let x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
const pairs=[
  ['Heading on white','#153f6b','#ffffff'],
  ['Body text on white','#223b54','#ffffff'],
  ['Secondary text on white','#506a81','#ffffff'],
  ['Primary button text','#ffffff','#102e4f'],
  ['Grade button selected','#ffffff','#123b67'],
  ['Information strip text','#214f80','#e9f2fe'],
  ['Warning strip text','#815720','#fff0e0'],
];
for(const [name,foreground,background] of pairs){const value=ratio(foreground,background);console.log(`${value>=4.5?'PASS':'CHECK'} ${value.toFixed(2)}:1  ${name} (${foreground} / ${background})`);}
console.log('Spot checks only. Audit all text, icons, states and focus indicators manually with WAVE/Lighthouse.');
