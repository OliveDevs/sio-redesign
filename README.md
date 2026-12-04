# SIO redesign

A redesign of Carnegie Mellon's Student Information Online (SIO), the portal students use for grades, registration, bills, housing and personal info.

**Live demo:** https://olivedevs.github.io/sio-redesign/

This is an unofficial concept. It isn't affiliated with Carnegie Mellon. The demo student carries my name, but every grade, course and dollar amount is made up, and nothing connects to a real system.

![Home](docs/home.png)

## What was wrong with the old SIO

- **Two apps glued together.** About half the pages live on a newer site (`/sio/mpa/...`). The other half use an older single-page app (`/sio/#...`) that loads with a full-screen spinner and then a "Please Wait" box.
- **34 links in five dropdowns**, plus eight My Info tabs and 24 footer links, with no search.
- **A home page that says nothing.** It's four photo tiles. To see what you owe or when you register, you click into each section.
- **Policy text in every sidebar.** Registration alone stacks seven info boxes next to your schedule.
- **Mainframe course names** like "PRIN IMPRTV COMPTATN" and "INTR CMPTR SYSTEMS".

## What changed

- **A home page that's a real hub.** A banner lists what needs you, three cards show enrollment, your balance and spring registration, and the middle holds your week with color-coded classes. Around it are upcoming dates, quick actions, degree progress and campus essentials (housing, meal plan, ID card, insurance, family access). Everything links to its full page.
- **One layout for every page.** A sidebar with icons groups everything into seven sections, and the pages inside a section open under it. Every page has a title, one sentence on what it's for, and its content in a card.
- **Search everything with Ctrl K / ⌘K.** It covers all 38 pages and the CMU sites from the old footer.
- **Full course names everywhere**, with the course number underneath.
- **Policy moves to "Good to know".** Short expandable notes at the bottom of the page replace the sidebar boxes.
- **Things you can actually do in the demo:** plan a spring schedule with live conflict checks, register and drop, leave a waitlist, pay part of a bill, change aid permissions and update pronouns. Changes are saved in your browser. "Reset demo" in the sidebar puts everything back.
- **A light/dark toggle in the top bar**, plus a mobile layout, keyboard focus and print styles.
- **The week view catches clashes.** Classes that overlap sit side by side, outlined in red.

The colors are Carnegie Mellon's brand palette: Carnegie Red, Iron Gray and Steel Gray, with Scots Rose for red in dark mode. Type is Open Sans, with Source Serif 4 for the Carnegie Mellon wordmark. Both are the university's brand typefaces.

| Dark mode | Schedule | Mobile |
| --- | --- | --- |
| ![Home in dark mode](docs/home-dark.png) | ![Schedule](docs/schedule.png) | ![Home on mobile](docs/home-mobile.png) |

## Every page, old and new

| Section | New page | Old SIO |
| --- | --- | --- |
| Academics | Grades and QPA | `/sio/mpa/grades/home` |
| | Enrollment status | `/sio/mpa/grades/enrollmentstatus` |
| | Enrollment verification | `/sio/mpa/grades/verifications` |
| | Transcripts | `/sio/mpa/grades/transcripts` |
| | Graduation and diploma | `/sio/mpa/academicinfo/graduationanddiploma` |
| Schedule | My schedule | `/sio/mpa/semesterschedule` |
| | Plan a schedule | `/sio/#schedule-plan` |
| | Registration | `/sio/#schedule-registration` |
| | Time conflicts | `/sio/mpa/schedule/courseconflicts` |
| | Waitlist history | `/sio/mpa/schedule/waitlisthistory` |
| | Dropped courses | `/sio/#schedule-drops` |
| Finances | Balance | `/sio/#finances-home` |
| | Make a payment | `/sio/#finances-paynow` |
| | Invoices | `/sio/#finances-invoices` |
| | Account activity | `/sio/mpa/finances/accountactivity` |
| | Bank accounts | `/sio/mpa/finances/bankaccounts` |
| | Bank account activity | `/sio/#finances-bankaccountactivity` |
| | Financial aid | My Student Aid (separate site) |
| | Aid permissions | `/sio/#finances-titleIVAuth` |
| | Federal loans | `/sio/#finances-federalloansummary` |
| | 1098-T tax form | `/sio/mpa/finances/irstuitionstatement` |
| | Student job earnings | `/sio/#finances-taxableearnings` |
| Campus life | Overview | `/sio/mpa/campuslife/home` |
| | Housing | `/sio/mpa/campuslife/housing` |
| | Meal plan | `/sio/mpa/campuslife/dining` |
| | ID card | `/sio/mpa/campuslife/idcard` |
| | Health insurance | `/sio/mpa/campuslife/healthinsurance` |
| My info | Personal information | `/sio/mpa/myinfo/personalinfo` |
| | Name pronunciation and pronouns | `/sio/mpa/myinfo/pronunciation` |
| | Student identity | `/sio/mpa/myinfo/studentidentity` |
| | Family and emergency contacts | `/sio/mpa/myinfo/familyfriends` |
| | Addresses | campus, off-campus and permanent address, three pages merged into one |
| | Student ID and card number | `/sio/mpa/myinfo/studentidcard` |
| Documents | Documents | `/sio/mpa/documents` |
| Help | Contacts | `/sio/mpa/importantcontacts` |
| | Questions | `/sio/mpa/faqs` |
| | Send feedback | `/sio/mpa/feedback` |
| | Other CMU sites | the footer's quick links |

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`. Each push to `main` deploys it to GitHub Pages through `.github/workflows/deploy.yml`.

Built with React, TypeScript, Vite and Lucide icons. There's no UI library: the styles are one CSS file (`src/styles.css`). The made-up data is in `src/data.ts`, and the list of pages is in `src/nav.ts`.
