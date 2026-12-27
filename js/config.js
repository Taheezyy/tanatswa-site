/* =====================================================================
   TANATSWA INC - SITE CONTENT (EDIT THIS FILE)
   ---------------------------------------------------------------------
   Everything you are likely to change lives here: prices, links, text,
   image paths. You normally do not need to touch the HTML or CSS. The only
   exceptions (footer backup links, share-preview address) are listed in
   README.md.

   - Keep every quote mark ("), comma (,) and bracket exactly as it is.
   - Change only the text between the quote marks.
   - Image paths are relative to the site folder (no leading slash).
   ===================================================================== */

window.TANATSWA = {
  // Your Payhip store (used by the "Visit our Payhip store" link in the footer).
  storeUrl: "https://payhip.com/VTANATSWA",

  // Email shown and linked in the footer of every page.
  contactEmail: "tanatswainc@gmail.com",

  // Instagram page linked in the footer of every page.
  instagramUrl: "https://www.instagram.com/tanatswa.inc/",

  // TikTok page linked in the footer of every page.
  tiktokUrl: "https://www.tiktok.com/@tanatswainc",

  // YouTube page linked in the footer of every page.
  youtubeUrl: "https://www.youtube.com/@tanatswainc",

  // Facebook page linked in the footer of every page.
  facebookUrl: "https://www.facebook.com/profile.php?id=61597430317105",

  // GitHub profile (pinned repos: Starter Kit preview, skills, animations) linked in the footer.
  githubUrl: "https://github.com/Taheezyy",

  // The quiet card shown under the products. Set to null to hide it.
  comingSoon: {
    heading: "More products coming soon",
    body: "New digital tools for work, money and life in the UAE are on the way."
  },

  // What Desk Buddy says on the home page (computers only). He starts with the first one
  // and each click shows the next. `product` is a product id from the list below and adds
  // a link to it with the words in `link`; leave both out for a tip without a link.
  // Keep each text to about 60 characters.
  buddyTips: [
    { text: "Hi, I'm Buddy. Click me and I'll point you to the right kit." },
    { text: "Applying for jobs in the Gulf? Start with your CV.", product: "cv-builder-master-kit", link: "See the CV kit" },
    { text: "Interview coming up? Practise your answers first.", product: "interview-prep-pack", link: "See the prep pack" },
    { text: "Want to know where your dirhams go each month?", product: "uae-2027-money-reset", link: "See the Money Reset" },
    { text: "Planning time off in 2027? Make your leave go further.", product: "uae-2027-leave-planner", link: "See the Leave Planner" },
    { text: "New to Dubai? This guide is free.", product: "dubai-guide", link: "See the free guide" }
  ],

  // One object per product. To add a product, copy a whole { ... } block,
  // paste it after the last one (with a comma between blocks) and edit it.
  products: [
    {
      id: "gulf-job-hunt-bundle",
      // The ids of the products in this bundle. They are shown right after it, each with
      // the line "Or get all three free" (worked out from the prices in this file).
      bundleOf: ["cv-builder-master-kit", "job-hunt-tracker", "interview-prep-pack"],
      // One line for the product card on the home page.
      short: "The CV kit, job tracker and interview pack together in one download.",
      icon: "sheet",
      name: "Gulf Job Hunt Bundle",
      price: "Free",
      description:
        "Write your CV, keep on top of every application and walk into interviews prepared. " +
        "All three kits, free, in one download.",

      buyUrl: "https://payhip.com/b/z4Q3H",
      buyLabel: "Get it free",

      included: [
        "CV Builder Master Kit: 6 CV templates and 3 matching cover letters",
        "Gulf Job Hunt Tracker: follow-up dates, interviews and offers in one Excel file",
        "Gulf Interview Prep Pack: 19-page PDF guide and a practice workbook",
        "Everything in the three separate kits, on one download page",
        "Log in to a free Payhip buyer account to download"
      ],

      compatibility: "CVs: Word, WPS Office and Google Docs. Spreadsheets: Excel, WPS Office and Google Sheets",

      images: [
        { src: "assets/bundle-cover.webp", width: 1000, height: 750, alt: "Gulf Job Hunt Bundle cover with CV templates, interview guide pages and the job tracker" },
        { src: "assets/bundle-inside.webp", width: 1000, height: 750, alt: "What is inside each of the three kits: CV Builder Master Kit, Job Hunt Tracker and Interview Prep Pack" },
        { src: "assets/bundle-how.webp", width: 1000, height: 750, alt: "Four steps: write your CV, track each job, practise your answers and compare offers" }
      ]
    },
    {
      id: "uae-2027-money-reset",
      // One line for the product card on the home page.
      short: "A dirham budget that knows about rent cheques, Eid, summer flights and Tabby.",
      icon: "grid",
      name: "UAE 2027 Money Reset",
      price: "Free",
      description:
        "A dirham budget for how money works here: rent in cheques, Eid, summer flights, " +
        "school fees, and the Tabby payment you forgot about.",

      buyUrl: "https://payhip.com/b/WT9jy",
      buyLabel: "Get it free",

      included: [
        "Dashboard: money in, money out and what is due next, for any month",
        "Budget and spending log: 50/30/20 or your own split",
        "Rent cheques and big bills, turned into one monthly amount",
        "Tabby and Tamara tracker, plus a credit score page",
        "Three savings challenges in dirhams",
        "8 low-ink printable pages in A4 and US Letter, and a filled-in example"
      ],

      compatibility: "Works with Microsoft Excel and Google Sheets, plus printable PDFs",

      images: [
        { src: "assets/money-cover.webp", width: 1000, height: 750, alt: "UAE 2027 Money Reset cover with the budget dashboard and savings challenge printables" },
        { src: "assets/money-paylater.webp", width: 1000, height: 750, alt: "The Tabby, Tamara and card instalments tab with what you pay each month" },
        { src: "assets/money-bigbills.webp", width: 1000, height: 750, alt: "The Big Bills and Rent Cheques tabs with due dates and amounts in AED" },
        { src: "assets/money-inside.webp", width: 1000, height: 750, alt: "What is inside: dashboard, budget, credit score, savings challenges, printables and an example" }
      ]
    },
    {
      id: "networking-in-the-uae",
      // One line for the product card on the home page.
      short: "11 short videos on what to say at UAE events, from hello to follow-up.",
      icon: "chat",
      name: "Networking in the UAE: The First-Move Course",
      price: "Free",
      description:
        "Short animated videos that show you exactly what to say at a UAE networking event, " +
        "from walking up to a stranger to turning a business card into a coffee.",

      buyUrl: "https://payhip.com/b/sG7Ic",
      buyLabel: "Get it free",

      included: [
        "11 vertical videos, 1 to 2 minutes each, made for your phone",
        "Core course (7 videos): the first move, walking up, the ask and the follow-up",
        "Graduate track (2): career fairs, and from contact to mentor",
        "Business-owner track (2): be remembered, and from a card to a coffee",
        "11 two-page notes PDFs with the exact words to say",
        "33-question quiz that works offline in any browser"
      ],

      compatibility: "Videos (MP4), notes (PDF) and a quiz (HTML). Voices are AI-generated",

      images: [
        { src: "assets/networking-cover.webp", width: 1000, height: 750, alt: "Networking in the UAE course cover with the notes and a video on a phone" },
        { src: "assets/networking-videos.webp", width: 1000, height: 750, alt: "Three of the course videos shown on phone screens" },
        { src: "assets/networking-notes.webp", width: 1000, height: 750, alt: "The two-page notes and the 33-question quiz" },
        { src: "assets/networking-tracks.webp", width: 1000, height: 750, alt: "Three tracks: core course, graduate track and business-owner track" }
      ]
    },
    {
      id: "uae-2027-leave-planner",
      // One line for the product card on the home page.
      short: "Turn 13 leave days into 37 days off around the 2027 UAE holidays.",
      icon: "grid",
      name: "UAE 2027 Leave Planner",
      price: "Free",
      description:
        "Turn 13 leave days into 37 days off in 2027. See every UAE public holiday " +
        "and exactly which days to take off, track your leave and budget each trip " +
        "in AED. Eid dates are expected dates until the UAE confirms them.",

      buyUrl: "https://payhip.com/b/5Jnyj",
      buyLabel: "Get it free",

      included: [
        "Excel and Google Sheets planner with all 2027 UAE public holidays",
        "8 ready-made leave plans around New Year, both Eids and National Day",
        "Your settings: Sat + Sun, Fri + Sat or another weekend, and your allowance",
        "My Leave tracker with your balance, plus a colour-coded year calendar",
        "Trip budget in AED for each break",
        "15-page low-ink printable in A4 and US Letter"
      ],

      compatibility: "Works with Microsoft Excel and Google Sheets, plus a printable PDF",

      images: [
        { src: "assets/leave-cover.webp", width: 1000, height: 750, alt: "UAE 2027 Leave Planner cover with the year-at-a-glance calendar" },
        { src: "assets/leave-plans.webp", width: 1000, height: 750, alt: "The Leave Plans tab: eight ready-made breaks with days off and leave needed" },
        { src: "assets/leave-inside.webp", width: 1000, height: 750, alt: "What is inside: holidays, settings, leave tracker, year calendar, trip budget and printable pages" },
        { src: "assets/leave-how.webp", width: 1000, height: 750, alt: "Three steps: set your week, choose your breaks, budget and book" }
      ]
    },
    {
      id: "digital-shop-starter-kit",
      // One line for the product card on the home page.
      short: "Build your own shop website with Claude and Claude Code.",
      icon: "sheet",
      name: "Digital Shop Starter Kit",
      price: "Free",
      description:
        "Get your own shop website for your digital products. Fill in one file, run one command " +
        "and host it free. It's the workflow behind this website, for Claude and Claude Code.",

      buyUrl: "https://payhip.com/b/87PXF",
      buyLabel: "Get it free",

      included: [
        "Website template and builder: home, products, privacy, terms and refund pages",
        "6 step-by-step guides with copy-paste prompts",
        "6 Claude skills, from store listings to publishing",
        "Buy buttons link to Payhip, Gumroad, Etsy, Shopify, Ko-fi and more",
        "A worked example: a real six-product shop",
        "For intermediate Claude users. No HTML needed"
      ],

      compatibility: "Needs a Claude plan with Claude Code, Python 3.9+ and a free GitHub account. Not affiliated with Anthropic",

      images: [
        { src: "assets/starter-cover.webp", width: 1000, height: 750, alt: "Digital Shop Starter Kit cover with the finished site on two phones" },
        { src: "assets/starter-inside.webp", width: 1000, height: 750, alt: "What is inside: guides, Claude skills, one file to fill in, website, example and project map" },
        { src: "assets/starter-site.webp", width: 1000, height: 750, alt: "The site it builds: home, products with galleries and legal pages" },
        { src: "assets/starter-how.webp", width: 1000, height: 750, alt: "How it works: fill in site.yml, run the build and publish free" }
      ]
    },
    {
      id: "cv-builder-master-kit",
      // One line for the product card on the home page.
      short: "Editable Gulf-style CV and cover letter templates in Word.",
      // The little 3D icon on the home page card: "sheet", "grid", "map" or "chat" (or leave it out).
      icon: "sheet",
      name: "CV Builder Master Kit",
      price: "Free",
      description:
        "Fill in your details and get a CV that shows what Gulf employers look for: " +
        "nationality, visa status, notice period and a photo where it's needed. " +
        "Editable templates, with matching cover letters.",

      // Where the "Get it free" button goes (opens in a new tab).
      buyUrl: "https://payhip.com/b/vXpc6",
      buyLabel: "Get it free",

      // Bullet list under "What's included".
      included: [
        "9 editable Word files, A4",
        "3 Classic CVs with photo",
        "3 ATS-friendly CVs",
        "3 matching cover letters",
        "3 colours: Navy, Charcoal, Black",
        "Start Here guide (PDF)"
      ],

      // Single line under the list.
      compatibility: "Works with Microsoft Word, WPS Office and Google Docs",

      // Pictures. The FIRST one is the large main image; every image also
      // becomes a clickable thumbnail. width/height are the real pixel size
      // of the file (they stop the page jumping while it loads).
      // zoomSrc is optional: a copy at exactly twice that size, used by the
      // zoom viewer so small text stays sharp.
      images: [
        {
          src: "assets/cover.webp", width: 1000, height: 750,
          zoomSrc: "assets/cover-large.webp",
          alt: "CV Builder Master Kit cover showing sample CV templates"
        },
        {
          src: "assets/included.webp", width: 1000, height: 750,
          alt: "Overview of the 9 included files: 3 Classic CVs, 3 ATS-friendly CVs and 3 cover letters"
        },
        {
          src: "assets/styles.webp", width: 1000, height: 750,
          zoomSrc: "assets/styles-large.webp",
          alt: "The Classic and ATS-friendly CV styles side by side"
        },
        {
          src: "assets/colours.webp", width: 1000, height: 750,
          zoomSrc: "assets/colours-large.webp",
          alt: "The three colour options: Navy, Charcoal and Black"
        }
      ]
    },
    {
      id: "job-hunt-tracker",
      // One line for the product card on the home page.
      short: "Track every application, interview and offer in one spreadsheet.",
      icon: "grid",
      name: "Gulf Job Hunt Tracker",
      price: "Free",
      description:
        "Know who to chase today, which job sites get you interviews and which offer " +
        "is worth the most. One spreadsheet for your whole Gulf job search, with " +
        "follow-up dates that fill in for you.",

      buyUrl: "https://payhip.com/b/b3cWm",
      buyLabel: "Get it free",

      included: [
        "1 Excel file (.xlsx) with 7 tabs",
        "Applications: automatic follow-up dates and a red Due flag",
        "Interviews and Contacts tabs with reminders",
        "Offer Compare: salary, allowances, flights and gratuity in AED",
        "Dashboard: response rate and which job sites get you interviews",
        "200 rows ready to fill, with an example row on each tab"
      ],

      compatibility: "Works with Microsoft Excel, WPS Office and Google Sheets",

      images: [
        {
          src: "assets/tracker-cover.webp", width: 1000, height: 750,
          alt: "Gulf Job Hunt Tracker cover showing the dashboard"
        },
        {
          src: "assets/tracker-applications.webp", width: 1000, height: 750,
          alt: "The Applications tab with follow-up dates and red Due flags"
        },
        {
          src: "assets/tracker-offers.webp", width: 1000, height: 750,
          alt: "The Offer Compare tab adding up three job offers in AED"
        },
        {
          src: "assets/tracker-inside.webp", width: 1000, height: 750,
          alt: "The seven tabs included in the tracker"
        }
      ]
    },
    {
      id: "interview-prep-pack",
      // One line for the product card on the home page.
      short: "28 interview questions answered, plus a workbook to practise your own.",
      icon: "chat",
      name: "Gulf Interview Prep Pack",
      price: "Free",
      description:
        "Walk into your UAE interview knowing exactly what to say. A 19-page " +
        "PDF guide with the questions Gulf employers ask, how to answer them and " +
        "example answers, plus an Excel workbook to practise until each answer is ready.",

      buyUrl: "https://payhip.com/b/k7CMB",
      buyLabel: "Get it free",

      included: [
        "19-page PDF guide and an Excel workbook",
        "The 8 Gulf questions: why the UAE, salary in AED, notice period, visa status and more",
        "20 common questions, each with how to answer and an example answer",
        "STAR stories and a 60-second \"Tell me about yourself\"",
        "Follow-up email templates and an offer letter checklist",
        "A 7-day plan if your interview is next week"
      ],

      compatibility: "Works with Microsoft Excel, WPS Office and Google Sheets",

      images: [
        {
          src: "assets/interview-cover.webp", width: 1000, height: 750,
          alt: "Gulf Interview Prep Pack cover with the PDF guide"
        },
        {
          src: "assets/interview-guide.webp", width: 1000, height: 750,
          alt: "Three guide pages: the Gulf questions, salary talk in AED and the offer letter check"
        },
        {
          src: "assets/interview-workbook.webp", width: 1000, height: 750,
          alt: "The Answer Bank tab of the workbook, with practice scores and a Ready status"
        },
        {
          src: "assets/interview-inside.webp", width: 1000, height: 750,
          alt: "What is in the pack: Gulf questions, common questions, STAR stories, emails, offer checklist and a 7-day plan"
        }
      ]
    },
    {
      id: "dubai-guide",
      // One line for the product card on the home page.
      short: "Your first week in Dubai, saving money and job hunting, in one PDF.",
      icon: "map",
      name: "Navigating Dubai: Free Guide",
      price: "Free",
      description:
        "Get your first week in Dubai sorted: SIM, Nol card, getting around, and the " +
        "Metro rules that can cost you AED 100. Plus cheap days out and job hunting, " +
        "in a PDF made for your phone. Every price and rule is researched and dated.",

      buyUrl: "https://payhip.com/b/Ierq8",
      buyLabel: "Get it free",

      included: [
        "26-page PDF guide",
        "Just arrived: SIM, Nol card, airport, Emirates ID",
        "Living there: getting around and saving money",
        "Visiting: sights by Metro and free days out",
        "Job hunting: where to look and avoiding scams",
        "50+ facts, each dated and linked to its source"
      ],

      compatibility: "PDF, reads on any phone",

      images: [
        {
          src: "assets/dubai-guide-cover.webp", width: 1000, height: 750,
          alt: "Navigating Dubai free guide cover, dark with gold lettering"
        },
        {
          src: "assets/dubai-guide-inside.webp", width: 1000, height: 750,
          alt: "Three inside pages of the guide shown on phone screens"
        },
        {
          src: "assets/dubai-guide-parts.webp", width: 1000, height: 750,
          alt: "The guide's four parts: Just arrived, Living there, Visiting and Job hunting"
        }
      ]
    },
    {
      id: "christmas-at-work-pack",
      // One line for the product card on the home page.
      short: "Run the office Secret Santa in minutes, and keep your gift budget on track.",
      icon: "grid",
      name: "Christmas at Work Pack",
      price: "Free",
      description:
        "Everything the office Secret Santa organiser needs: a fillable printable kit " +
        "from announcement to big reveal, plus a gift and budget tracker that draws " +
        "the names for you so nobody ever gets themselves.",

      buyUrl: "https://payhip.com/b/AK7I8",
      buyLabel: "Get it free",

      included: [
        "11-page fillable PDF kit, in A4 and US Letter",
        "Announcement poster, rules poster and sign-up sheet",
        "Wishlist cards, draw slips, clue cards and 10 gift tags",
        "\"Guess your Santa\" game and thank-you notes",
        "Excel tracker: automatic Secret Santa draw with private messages",
        "Gift list and Christmas budget in AED"
      ],

      compatibility: "Works with Microsoft Excel and any PDF reader",

      images: [
        { src: "assets/xmas-work-cover.webp", width: 1000, height: 750, alt: "Christmas at Work Pack cover with the Office Secret Santa Kit pages" },
        { src: "assets/xmas-work-printables.webp", width: 1000, height: 750, alt: "The printable pages: poster, wishlists, draw slips, clue cards, tags and thank-you notes" },
        { src: "assets/xmas-work-draw.webp", width: 1000, height: 750, alt: "The Secret Santa Draw tab giving each person their name and a private message" },
        { src: "assets/xmas-work-budget.webp", width: 1000, height: 750, alt: "The Christmas budget tab with gifts by group and extras in AED" }
      ]
    },
    {
      id: "dubai-christmas-tags-cards",
      // One line for the product card on the home page.
      short: "Desert-Christmas gift tags, folding cards and WhatsApp e-cards.",
      icon: "sheet",
      name: "Dubai Christmas Tags & Cards",
      price: "Free",
      description:
        "Christmas, desert style. Six original illustrated designs, from a camel in a " +
        "Santa hat to a snowy Burj, as printable gift tags, folding cards and e-cards " +
        "to send home on WhatsApp.",

      buyUrl: "https://payhip.com/b/xYVXk",
      buyLabel: "Get it free",

      included: [
        "16 gift tags with To/From lines (2 A4 sheets)",
        "6 folding cards: print on A4, fold to A5",
        "2 inside pages: printed greeting or write your own",
        "6 e-cards sized for WhatsApp and Instagram",
        "Easy print guide"
      ],

      compatibility: "PDF and PNG, print at home or send from your phone",

      images: [
        { src: "assets/xmas-dubai-cover.webp", width: 1000, height: 750, alt: "Dubai Christmas Tags and Cards cover with six illustrated designs" },
        { src: "assets/xmas-dubai-tags.webp", width: 1000, height: 750, alt: "Two sheets of illustrated gift tags with To and From lines" },
        { src: "assets/xmas-dubai-cards.webp", width: 1000, height: 750, alt: "Six folding Christmas cards with desert designs" },
        { src: "assets/xmas-dubai-ecards.webp", width: 1000, height: 750, alt: "E-cards shown on two phones, ready to send on WhatsApp" }
      ]
    }
  ]
};
