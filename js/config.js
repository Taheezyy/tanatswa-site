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

  // GitHub profile (pinned repos: Starter Kit preview, skills, animations) linked in the footer.
  githubUrl: "https://github.com/Taheezyy",

  // The quiet card shown under the products. Set to null to hide it.
  comingSoon: {
    heading: "More products coming soon",
    body: "New digital tools for job seekers and students are on the way."
  },

  // One object per product. To add a product, copy a whole { ... } block,
  // paste it after the last one (with a comma between blocks) and edit it.
  products: [
    {
      id: "uae-2027-leave-planner",
      // One line for the product card on the home page.
      short: "Turn 13 leave days into 37 days off around the 2027 UAE holidays.",
      icon: "grid",
      name: "UAE 2027 Leave Planner",
      price: "AED 19",
      description:
        "Every 2027 UAE public holiday in one place, and exactly which days to " +
        "take off to turn a few leave days into long breaks. Track your leave, " +
        "see the whole year on one sheet and budget each trip in AED.",

      buyUrl: "https://payhip.com/b/5Jnyj",
      buyLabel: "Buy on Payhip",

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
      id: "christmas-at-work-pack",
      // One line for the product card on the home page.
      short: "Run the office Secret Santa in minutes, and keep your gift budget on track.",
      icon: "grid",
      name: "Christmas at Work Pack",
      price: "AED 17.50",
      description:
        "Everything the office Secret Santa organiser needs: a fillable printable kit " +
        "from announcement to big reveal, plus a gift and budget tracker that draws " +
        "the names for you so nobody ever gets themselves.",

      buyUrl: "https://payhip.com/b/AK7I8",
      buyLabel: "Buy on Payhip",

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
      price: "AED 12.50",
      description:
        "Christmas, desert style. Six original illustrated designs, from a camel in a " +
        "Santa hat to a snowy Burj, as printable gift tags, folding cards and e-cards " +
        "to send home on WhatsApp.",

      buyUrl: "https://payhip.com/b/xYVXk",
      buyLabel: "Buy on Payhip",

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
    },
    {
      id: "cv-builder-master-kit",
      // One line for the product card on the home page.
      short: "Editable Gulf-style CV and cover letter templates in Word.",
      // The little 3D icon on the home page card: "sheet", "grid", "map" or "chat" (or leave it out).
      icon: "sheet",
      name: "CV Builder Master Kit",
      price: "AED 25.50",
      description:
        "Editable CV and cover letter templates for Gulf job seekers. " +
        "Pick a style, add your details and export a polished A4 document.",

      // Where the "Buy on Payhip" button goes (opens in a new tab).
      buyUrl: "https://payhip.com/b/vXpc6",
      buyLabel: "Buy on Payhip",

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
      price: "AED 14.50",
      description:
        "One spreadsheet for every application, interview and offer in your " +
        "Gulf job search. Follow-up dates fill in for you, and a red flag shows " +
        "who to chase today.",

      buyUrl: "https://payhip.com/b/b3cWm",
      buyLabel: "Buy on Payhip",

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
      price: "AED 19.50",
      description:
        "Walk into your UAE interview knowing exactly what to say. A 19-page " +
        "PDF guide with the questions Gulf employers ask, how to answer them and " +
        "example answers, plus an Excel workbook to practise until each answer is ready.",

      buyUrl: "https://payhip.com/b/k7CMB",
      buyLabel: "Buy on Payhip",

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
        "A phone-friendly PDF guide to your first week in Dubai, everyday " +
        "savings, cheap days out and job hunting. Every price and rule is " +
        "researched and dated.",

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
    }
  ]
};
