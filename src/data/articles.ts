export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTable;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  updatedDate: string;
  readTime: string;
  summary: string;
  primaryKeyword: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  relatedSlugs: string[];
}

export const SITE_URL = 'https://stark-industries.abhinavdubey.in';

export const ARTICLES: Article[] = [
  {
    slug: 'stark-industries-explained',
    title: 'Stark Industries Explained: Fictional History, Founders, CEOs & Technology',
    metaTitle: 'Stark Industries Explained — Founder, CEOs & Tech (Fictional)',
    metaDescription:
      'What is Stark Industries? Learn the fictional history, founders, CEOs, and technology divisions of Stark Industries across Marvel Comics and the MCU.',
    category: 'Universe & Lore',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    readTime: '6 min read',
    summary:
      'A clear, factual guide to Stark Industries in Marvel Comics and the Marvel Cinematic Universe — covering who founded it, who led it, what technology it develops, and how it differs from real-world companies.',
    primaryKeyword: 'stark industries explained',
    sections: [
      {
        heading: 'What Is Stark Industries? (Fictional vs. Real-World Clarification)',
        paragraphs: [
          'Stark Industries is a fictional multinational technology and industrial conglomerate created by Marvel Comics writers Stan Lee, Larry Lieber, Don Heck, and Jack Kirby. It first appeared in Tales of Suspense #39 (1963) alongside Iron Man and became a central fixture of the Marvel Cinematic Universe (MCU) starting with Iron Man (2008).',
          'To be clear: Stark Industries (and related names such as Stark Enterprises, Stark International, or Stark Solutions) is strictly a fictional company. It is not a real defense contractor or consumer electronics manufacturer, and this website is an unofficial fan-made prop project not affiliated with Marvel Studios or Disney.',
        ],
      },
      {
        heading: 'Who Founded Stark Industries and Who Serves as CEO?',
        paragraphs: [
          'In both Marvel Comics and the MCU, Stark Industries was founded by Howard Stark, an inventor and industrialist who built the company into a major aerospace and engineering firm during the mid-20th century. After Howard and Maria Stark died in 1991 (in the MCU timeline), Obadiah Stane served as interim CEO until Tony Stark came of age and assumed leadership.',
          'Later in the MCU timeline (beginning in Iron Man 2), Tony Stark appointed Virginia "Pepper" Potts as Chief Executive Officer so he could focus on research, clean energy, and Iron Man engineering. Across comics continuity, the company has also operated under names such as Stark International, Stark Enterprises, and Stark Resilient.',
        ],
        table: {
          caption: 'Key Fictional Leadership Milestones in the MCU',
          headers: ['Leader', 'Fictional Role', 'Era / Focus'],
          rows: [
            ['Howard Stark', 'Founder & First CEO', 'Mid-20th century industrial engineering & Stark Expo'],
            ['Obadiah Stane', 'Interim CEO', 'Managed operations until Tony Stark assumed control'],
            ['Tony Stark', 'CEO / Owner & Chief Engineer', 'Transitioned from defense systems to Arc Reactor clean energy'],
            ['Virginia "Pepper" Potts', 'Chief Executive Officer', 'Led corporate operations, clean energy, and Stark Tower'],
          ],
        },
      },
      {
        heading: 'What Technology Does Stark Industries Make in Fiction?',
        paragraphs: [
          'Early in Iron Man (2008), Stark Industries was depicted primarily as an advanced defense and aerospace manufacturer. Following Tony Stark’s return from captivity, the fictional company shut down its weapons manufacturing division and pivoted toward clean energy, artificial intelligence, robotics, and medical/prosthetic research.',
        ],
        bullets: [
          'Arc Reactor Clean Energy: Compact palladium and later new-element energy cores powering Stark Tower and Iron Man armor.',
          'AI & Autonomous Systems: Fictional assistants and neural interfaces such as J.A.R.V.I.S. and F.R.I.D.A.Y.',
          'Avionics & Exosuits: Repulsor propulsion, flight stabilizers, and modular Iron Man suits.',
          'Holographic & Fabrication Labs: Interactive 3D CAD workspaces used for rapid prototyping.',
        ],
      },
      {
        heading: 'Why Stark Industries Employee ID Badges Are Iconic Props',
        paragraphs: [
          'In Iron Man (2008) and subsequent MCU films, Stark Industries staff badges helped ground a superhero world in believable corporate design: crisp navy and cyan color palettes, geometric Arc Reactor watermarks, clear security clearance levels, and Code-128 barcodes. Cosplayers, collectors, and fans frequently recreate these badges as printable props using our free Stark Industries ID Card Generator.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Stark Industries a real company?',
        answer:
          'No. Stark Industries is a fictional technology company from Marvel Comics and the Marvel Cinematic Universe. Any real-world businesses sharing the surname Stark are unrelated to the fictional Marvel company.',
      },
      {
        question: 'Who is the CEO of Stark Industries in the MCU?',
        answer:
          'Tony Stark was CEO until he promoted Virginia "Pepper" Potts to Chief Executive Officer in Iron Man 2.',
      },
    ],
    relatedSlugs: ['tony-stark-and-stark-industries', 'iron-man-id-card-template', 'how-to-print-an-id-card'],
  },
  {
    slug: 'iron-man-id-card-template',
    title: 'Iron Man & Stark Industries ID Card Template Guide (Vertical & Horizontal)',
    metaTitle: 'Iron Man & Stark Industries ID Card Template Guide (Free PNG)',
    metaDescription:
      'Compare vertical and horizontal Iron Man & Stark Industries ID card templates, character presets, barcode fields, and how to export 3× print-ready PNGs.',
    category: 'Templates & Design',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    readTime: '5 min read',
    summary:
      'A practical walkthrough of both Stark Industries ID card templates built into our generator — covering vertical vs. horizontal layouts, preset profiles, photo framing, and lossless 3× PNG export.',
    primaryKeyword: 'iron man id card template',
    sections: [
      {
        heading: 'Two Ready-to-Customize Stark Industries Badge Templates',
        paragraphs: [
          'Whether you are preparing an Iron Man cosplay lanyard, a fan prop display, or a themed desk badge, choosing the right orientation makes a noticeable difference. Our Stark Industries ID Card Generator includes two distinct layouts inspired by Iron Man (2008) prop design, each with both front and back faces.',
        ],
        table: {
          caption: 'Vertical vs. Horizontal Template Specifications',
          headers: ['Template Variation', 'Preview Size', '3× Export PNG', 'Best Use Case'],
          rows: [
            ['Vertical Staff Credential', '320 × 490 px', '960 × 1470 px', 'Lanyard badges, cosplay props, portrait-forward display'],
            ['Horizontal Facility Pass', '500 × 335 px', '1500 × 1005 px', 'Wallet cards, horizontal badge reels, desk displays'],
          ],
        },
      },
      {
        heading: 'Included Character Presets',
        paragraphs: [
          'You can start from scratch or load one of three pre-configured Stark Industries profiles with a single click, then overwrite any field with your own name, title, security level, serial code, or photo:',
        ],
        bullets: [
          'Tony Stark — CEO/OWNER, Security Level 10, Serial Code TS-001-000.',
          'Virginia Potts — CHIEF EXECUTIVE OFFICER, Security Level 10, Serial Code VP-002-000.',
          'Peter Parker — RESEARCH INTERN, Security Level 3, Serial Code SI-118-PP.',
        ],
      },
      {
        heading: 'What Appears on the Front and Back of Each Badge',
        paragraphs: [
          'Every badge template renders a live front and back face that you can flip and export independently. The front features the Stark Industries header banner, your framed portrait with zoom and X/Y offset sliders, your nameplate, clearance string, and a dynamically generated Code-128 barcode based on your serial code.',
          'The back face includes the Stark Industries access return notice, a simulated holographic authenticity seal, a gold smart-chip graphic, a proximity card indicator, and a clear "Fictional Prop Credential" footer mark.',
        ],
      },
      {
        heading: '100% Browser-Local Privacy and Shareable Links',
        paragraphs: [
          'When you upload a personal portrait photo, it is read exclusively in your browser via the HTML5 FileReader API and composited locally on HTML5 Canvas. No image is ever uploaded to a server. If you click Share, only the text parameters (name, role, level, serial code, orientation, and side) are encoded in the URL — never your private photo.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I download both the front and back of the Stark Industries ID card?',
        answer:
          'Yes. Click Download ID Card (PNG) to save the front side, then click Show Back Side and download the back side as a separate matching 3× PNG for double-sided printing.',
      },
      {
        question: 'Do I need Photoshop or Canva to edit the Iron Man ID card template?',
        answer:
          'No. All text fields, portrait zoom/framing, barcode updates, and 3× PNG exports run directly in your web browser for free.',
      },
    ],
    relatedSlugs: ['how-to-print-an-id-card', 'standard-id-card-size-and-dimensions', 'tony-stark-and-stark-industries'],
  },
  {
    slug: 'tony-stark-and-stark-industries',
    title: 'Tony Stark, Pepper Potts & Peter Parker: Stark Industries Roles & Badge Profiles',
    metaTitle: 'Tony Stark & Stark Industries — Employee Roles & ID Profiles',
    metaDescription:
      'Explore the fictional Stark Industries roles of Tony Stark, Virginia Pepper Potts, and Peter Parker, plus how their security clearance levels map to badge props.',
    category: 'Characters & Profiles',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    readTime: '5 min read',
    summary:
      'A closer look at the three core characters featured in our badge presets — Tony Stark, Virginia "Pepper" Potts, and Peter Parker — and how their fictional roles and clearance levels work in the MCU.',
    primaryKeyword: 'tony stark id card',
    sections: [
      {
        heading: 'Tony Stark: CEO, Owner, and Chief Architect',
        paragraphs: [
          'Tony Stark is the public face and chief technological visionary of Stark Industries. In Iron Man (2008), Tony holds top-level corporate ownership and engineering authority before shifting the company away from weapons systems toward Arc Reactor clean energy and experimental R&D.',
          'In our generator preset, Tony Stark is styled with the designation CEO/OWNER, Security Level 10, and serial code TS-001-000 — reflecting the highest fictional access tier across Stark facilities.',
        ],
      },
      {
        heading: 'Virginia "Pepper" Potts: Chief Executive Officer',
        paragraphs: [
          'Starting as Tony Stark’s personal assistant and operational anchor, Virginia "Pepper" Potts became Chief Executive Officer of Stark Industries in Iron Man 2. She oversaw the company’s clean-energy transition, Stark Tower’s self-sustaining Arc Reactor power grid, and corporate governance.',
          'Her preset uses the designation CHIEF EXECUTIVE OFFICER, Security Level 10, and serial code VP-002-000.',
        ],
      },
      {
        heading: 'Peter Parker: Stark Industries Research Intern',
        paragraphs: [
          'In Spider-Man: Homecoming, Peter Parker’s mentorship under Tony Stark was publicly framed as a "Stark Internship" coordinated through Happy Hogan. That cover story inspired fans to design intern-level Stark Industries credentials with lower-tier lab clearance.',
          'Our Peter Parker preset reflects this fictional role with RESEARCH INTERN, Security Level 3, and serial code SI-118-PP.',
        ],
      },
      {
        heading: 'Customizing Badges for Other Fictional Characters or Yourself',
        paragraphs: [
          'Because every text field in the generator is editable, you can easily adapt any preset for other fan-favorite characters (such as James Rhodes or Happy Hogan) or create your own personalized Stark Industries engineer, researcher, or security division prop badge with your own portrait photo.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I make a badge for Happy Hogan or James Rhodes?',
        answer:
          'Yes. Select any preset in the generator, replace the Full Name, Job Title (for example, HEAD OF SECURITY), Security Level, and Badge Serial Code, and upload your chosen portrait image.',
      },
    ],
    relatedSlugs: ['stark-industries-explained', 'iron-man-id-card-template', 'how-to-print-an-id-card'],
  },
  {
    slug: 'how-to-print-an-id-card',
    title: 'How to Print a Custom ID Card at Home or a Print Shop (300 DPI Guide)',
    metaTitle: 'How to Print a Custom ID Card — 300 DPI, PVC & Lamination Guide',
    metaDescription:
      'Step-by-step guide to printing your downloaded Stark Industries ID card PNG at exact CR80 size (3.375 × 2.125 in) using cardstock, lamination, or PVC.',
    category: 'Printing & Props',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    readTime: '6 min read',
    summary:
      'Learn how to turn your exported 3× PNG badge into a crisp, durable physical prop using a home inkjet/laser printer, thermal laminator, or local PVC card print shop.',
    primaryKeyword: 'how to print an id card',
    sections: [
      {
        heading: 'Step 1: Export Both Front and Back at 3× Resolution',
        paragraphs: [
          'Start by downloading both sides of your badge from the Stark Industries ID Card Generator. Vertical badges export at 960 × 1470 px and horizontal badges export at 1500 × 1005 px. Both exceed 300 DPI when scaled to standard CR80 ID card dimensions, keeping small barcode lines and typography razor-sharp.',
        ],
      },
      {
        heading: 'Step 2: Set Exact Physical Print Dimensions (No Auto-Stretch)',
        paragraphs: [
          'A standard credit-card-sized ID badge (CR80 / ISO 7810 ID-1) measures 3.375 × 2.125 inches (85.6 × 54 mm) horizontally, or 2.125 × 3.375 inches (54 × 85.6 mm) vertically. Before printing, place your PNG into a document tool (such as Word, Google Docs, Pages, Figma, or Illustrator) and set the image width and height explicitly so your printer does not stretch the card to fill a full sheet.',
        ],
        bullets: [
          'Set printer scale to 100% (Actual Size) — disable "Fit to Page".',
          'Choose High / Best photo print quality in your printer dialog.',
          'Use matte or semi-gloss heavy cardstock (250–300 GSM) or photo paper for crisp navy blacks.',
        ],
      },
      {
        heading: 'Step 3: Choose Your Finishing Method',
        paragraphs: [
          'Depending on your budget and whether the prop is for a convention lanyard or long-term display, three finishing methods work best:',
        ],
        table: {
          caption: 'Comparison of DIY and Print-Shop Finishing Methods',
          headers: ['Method', 'Durability', 'Tools Needed', 'Best For'],
          rows: [
            ['Cardstock + Clear Badge Holder', 'Good', 'Home printer, scissors/trimmer, PVC sleeve + lanyard', 'Fastest, lowest-cost convention prop'],
            ['Photo Paper + 5–10 mil Lamination', 'Very Good', 'Home printer, laminating pouches, corner rounder', 'Rigid, glossy DIY badge with rounded corners'],
            ['Direct PVC Card Printing', 'Professional', 'Local print shop or online CR80 PVC printer', 'True credit-card thickness (30 mil / 0.76 mm)'],
          ],
        },
      },
      {
        heading: 'Step 4: Double-Sided Alignment & Corner Rounding',
        paragraphs: [
          'If printing at home without duplex precision, print the front and back side-by-side on the same sheet, trim cleanly, and adhere them back-to-back with a thin spray adhesive or double-sided tape before laminating. Finish with a 3 mm corner rounder punch to match the curved radius of real PVC ID cards.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What paper thickness is best for printing an ID badge at home?',
        answer:
          'Heavyweight 250–300 GSM matte cardstock or satin photo paper works best. Pairing 300 GSM paper with a 5 mil or 10 mil laminating pouch produces a rigid badge close to real PVC thickness.',
      },
      {
        question: 'Why did my printed ID card come out larger than a real badge?',
        answer:
          'Most OS print dialogs default to "Fit to Page." Always insert the PNG into a page layout at 2.125 × 3.375 inches (vertical) or 3.375 × 2.125 inches (horizontal) and print at 100% Actual Size.',
      },
    ],
    relatedSlugs: ['standard-id-card-size-and-dimensions', 'iron-man-id-card-template', 'stark-industries-explained'],
  },
  {
    slug: 'standard-id-card-size-and-dimensions',
    title: 'Standard ID Card Size & Dimensions: CR80 (ISO 7810 ID-1) & 300 DPI Pixel Guide',
    metaTitle: 'Standard ID Card Size & Dimensions — CR80 Inches, mm & Pixels',
    metaDescription:
      'Exact standard employee ID card dimensions (CR80 / ISO 7810 ID-1) in inches, millimeters, and 300 DPI pixels, plus how Stark Industries generator exports match them.',
    category: 'Technical Reference',
    publishedDate: '2026-12-26',
    updatedDate: '2026-12-26',
    readTime: '4 min read',
    summary:
      'Everything you need to know about real-world standard ID card dimensions — CR80 inches, millimeters, corner radius, thickness, and 300 DPI pixel sizes for vertical and horizontal badges.',
    primaryKeyword: 'standard id card size and dimensions',
    sections: [
      {
        heading: 'What Size Is a Standard Employee ID Card?',
        paragraphs: [
          'The global standard for employee ID badges, access keycards, driver’s licenses, and credit cards is CR80 — formally defined by the international standard ISO/IEC 7810 ID-1. Almost every commercial badge holder, rigid lanyard sleeve, and PVC card printer is built around CR80 dimensions.',
        ],
        table: {
          caption: 'Standard CR80 (ISO/IEC 7810 ID-1) Dimensions',
          headers: ['Measurement', 'Horizontal (Landscape)', 'Vertical (Portrait)'],
          rows: [
            ['Inches', '3.375 × 2.125 in', '2.125 × 3.375 in'],
            ['Millimeters', '85.60 × 53.98 mm', '53.98 × 85.60 mm'],
            ['Pixels at 300 DPI', '1013 × 638 px', '638 × 1013 px'],
            ['Standard Thickness', '30 mil (0.76 mm)', '30 mil (0.76 mm)'],
            ['Corner Radius', '3.18 mm (1/8 in)', '3.18 mm (1/8 in)'],
          ],
        },
      },
      {
        heading: 'How Our Generator Export Resolution Compares to 300 DPI',
        paragraphs: [
          'To ensure fine barcodes, micro-typography, and portrait edges stay crisp even on high-DPI photo printers, the Stark Industries ID Card Generator exports at 3× pixel density rather than bare 72 DPI screen resolution:',
        ],
        bullets: [
          'Vertical Export: 960 × 1470 px (~450 DPI when printed at 2.125 × 3.375 in).',
          'Horizontal Export: 1500 × 1005 px (~444 DPI when printed at 3.375 × 2.125 in).',
          'Lossless PNG format prevents JPEG compression artifacts around barcodes and white text.',
        ],
      },
      {
        heading: 'Common Badge Holder Sizes to Buy',
        paragraphs: [
          'When ordering clear vinyl or polycarbonate lanyard holders online, look for "CR80" or "credit card size" holders. Standard vertical holders accept inserts up to 2.25 × 3.5 inches, giving a comfortable margin around a trimmed CR80 card.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the pixel size of a CR80 ID card at 300 DPI?',
        answer:
          'At 300 DPI, a horizontal CR80 ID card is 1013 × 638 pixels and a vertical CR80 ID card is 638 × 1013 pixels. Our generator exports even higher resolution (1500 × 1005 px horizontal and 960 × 1470 px vertical) for sharper text and barcodes.',
      },
      {
        question: 'Is CR80 the same size as a credit card?',
        answer:
          'Yes. Both CR80 ID badges and standard bank/credit cards follow the ISO/IEC 7810 ID-1 specification (85.60 × 53.98 mm, 0.76 mm thick).',
      },
    ],
    relatedSlugs: ['how-to-print-an-id-card', 'iron-man-id-card-template', 'stark-industries-explained'],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
