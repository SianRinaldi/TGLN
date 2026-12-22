const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, LevelFormat, PageBreak, Footer, PageNumber, AlignmentType } = require('docx');
const C = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const OUT = process.argv[3];

const SKIP = new Set(['slug','legacyPath','date','img','googleFormId','googleFormEmailEntry','url_site','published','_readme']);
const LABEL = {
  heading:'Heading', title:'Menu name', body:'Text', intro:'Introduction', items:'Points', closing:'Closing text',
  ctaLabel:'Button words', ctaUrl:'Button link', ctaEnabled:'Show the button (Yes or No)',
  heroHeading:'Main heading', heroBody:'Main text', heroPrimaryLabel:'First button words', heroSecondaryLabel:'Second button words',
  figure:'Number', label:'Words under the number', alt:'Photo description (read aloud by screen readers)',
  quote:'Quote', name:'Name', source:'Publication', url:'Link', listenUrl:'Listen link', dateLabel:'Date shown',
  episode:'Episode', author:'Author', summary:'Short summary', status:'Status (open, closed or soon)', year:'This year', nextYear:'Next year',
  secondaryNote:'Small print under the banner', enabled:'Show the holding page instead of the full website (Yes or No)',
  formHeading:'Form heading', formBody:'Form text', emailLabel:'Email box label', buttonLabel:'Button words',
  privacyNote:'Privacy note', thanks:'Message after someone signs up', error:'Message if sign-up fails', emailSubject:'Email subject line',
  questionsLabel:'Words before the email address', socialLabel:'Social media heading', updated:'Last reviewed line',
  hanLinkLabel:'Link words', hanLinkUrl:'Link', tagline:'Tagline', description:'Description (shown in Google results)',
  email:'Contact email', acknowledgement:'Acknowledgement of Country', shortName:'Short name', reasons:'Reasons', team:'Team members',
  teamNote:'Team note', goals:'Goals', links:'Links in the post',
};
const ITEM = { stats:'Stat', columns:'Column', gallery:'Photo', testimonials:'Testimonial', sponsors:'Sponsor', media:'Media story',
  images:'Photo', ways:'Way to get involved', posts:'Post', links:'Link', sections:'Section' };
const PAGES = [
  ['comingSoon','Holding page (live now)'], ['registration','Registration banner (home page)'], ['home','Home page'],
  ['ourStory','Our story'], ['theNetwork','The network'], ['grtw','Girls Run the World'], ['getInvolved','Get involved'],
  ['blog','Podcast and blog'], ['childSafety','Child safety'], ['privacy','Privacy (hidden until confirmed)'], ['site','Across every page'],
];
const words = k => LABEL[k] || (k.replace(/Body$/,'Text').replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase()).replace(/ ([A-Z])/g,(m,c)=>' '+c.toLowerCase())) || (k.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase()).replace(/ ([A-Z])/g,(m,c)=>' '+c.toLowerCase()));
const out = [];
const label = t => out.push(new Paragraph({ spacing:{before:160, after:40}, keepNext:true, children:[new TextRun({text:t, color:'767676', size:18, bold:true})] }));
const text = t => out.push(new Paragraph({ spacing:{after:80}, children:[new TextRun(t)] }));
const bullet = t => out.push(new Paragraph({ numbering:{reference:'b', level:0}, spacing:{after:40}, children:[new TextRun(t)] }));
const show = v => typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v);

function block(obj, key) {
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('_') || SKIP.has(k) || (key==='site' && k==='url')) continue;
    if (v && typeof v === 'object' && !Array.isArray(v)) { label(words(k)); for (const [n,u] of Object.entries(v)) { label(n); text(u); } continue; }
    if (Array.isArray(v)) {
      if (v.every(x => typeof x === 'string')) { label(words(k)); v.forEach(bullet); continue; }
      v.forEach((x, i) => {
        out.push(new Paragraph({ heading:HeadingLevel.HEADING_3, children:[new TextRun(`${ITEM[k]||words(k)} ${i+1}`)] }));
        block(x, k);
      });
      continue;
    }
    label(words(k)); text(show(v));
  }
}

const H1 = t => new Paragraph({ heading:HeadingLevel.HEADING_1, children:[new TextRun(t)] });
const P = (t, o={}) => new Paragraph({ spacing:{after:120}, children:[new TextRun({text:t, ...o})] });
const N = t => new Paragraph({ numbering:{reference:'n', level:0}, spacing:{after:80}, children:[new TextRun(t)] });
const intro = [
  new Paragraph({ heading:HeadingLevel.TITLE, children:[new TextRun('TGLN website words')] }),
  P('Every word on www.thegirlsleadershipnetwork.org, as at Saturday 19 December 2026. Change anything you like, then send this document back to Sian, who will update the website.'),
  H1('How to make changes'),
  N('Turn on Track Changes first: on the Review tab, click Track Changes. This lets Sian see exactly what you changed.'),
  N('Type straight over the words you want to change.'),
  N('For bigger changes, add a comment in your own words (Review, then New Comment). For example: “Add a testimonial from Ava, aged 15: …” or “Swap the second and third photos.”'),
  N('Leave the small grey labels alone. They tell Sian where each piece of text sits on the website.'),
  N('For settings marked “Yes or No”, type Yes or No.'),
  N('Anything in [square brackets] is a placeholder that still needs a decision.'),
  P('Photos: email new photos to Sian with a note on where they go.', {italics:true}),
];
for (const [k, t] of PAGES) { out.push(new Paragraph({ children:[new PageBreak()] }), H1(t)); block(C[k], k); }

const doc = new Document({
  styles: { default: { document: { run: { font:'Arial', size:22 } } },
    paragraphStyles: [
      { id:'Title', name:'Title', basedOn:'Normal', run:{ font:'Arial', size:44, bold:true, color:'6E31B3' }, paragraph:{ spacing:{before:0, after:200}, keepNext:true } },
      { id:'Heading1', name:'Heading 1', basedOn:'Normal', next:'Normal', quickFormat:true, run:{ font:'Arial', size:34, bold:true, color:'6E31B3' }, paragraph:{ spacing:{before:240, after:160}, keepNext:true, outlineLevel:0 } },
      { id:'Heading3', name:'Heading 3', basedOn:'Normal', next:'Normal', quickFormat:true, run:{ font:'Arial', size:24, bold:true }, paragraph:{ spacing:{before:280, after:60}, keepNext:true, outlineLevel:2 } },
    ] },
  numbering: { config: [
    { reference:'b', levels:[{ level:0, format:LevelFormat.BULLET, text:'•', alignment:AlignmentType.LEFT, style:{ paragraph:{ indent:{ left:540, hanging:270 } } } }] },
    { reference:'n', levels:[{ level:0, format:LevelFormat.DECIMAL, text:'%1.', alignment:AlignmentType.LEFT, style:{ paragraph:{ indent:{ left:540, hanging:360 } } } }] },
  ] },
  sections: [{ properties:{ page:{ margin:{ top:1300, bottom:1300, left:1300, right:1300 } } },
    footers:{ default: new Footer({ children:[ new Paragraph({ alignment:AlignmentType.RIGHT, children:[ new TextRun({text:'TGLN website words, 19 December 2026  ·  page ', size:16, color:'767676'}), new TextRun({children:[PageNumber.CURRENT], size:16, color:'767676'}) ] }) ] }) },
    children:[...intro, ...out] }],
});
Packer.toBuffer(doc).then(b => fs.writeFileSync(OUT, b));
