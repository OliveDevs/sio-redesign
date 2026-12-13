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

## Beyond SIO

SIO links out to a lot of other CMU sites, so I clicked through each one and sorted them by how deep the fix should go.

- **Rebuilt inside SIO.** The Schedule of Classes is a 2014 servlet: you Cmd-click to pick several departments from a list box, and it shows no open seats and no workload data. It's now **Find courses**, with real search, filters for days, time, units, open seats and "fits my schedule", every section's open seats, and hours a week and ratings from past course evaluations. The final exam schedule is a 16-page PDF exported from a spreadsheet. Now your finals show up on My schedule and on **Final exams**, which checks for overlaps, adds them to your calendar in one click, and can look up any course.
- **Folded into SIO.** The academic calendar PDF is now **Important dates**, which shows only the dates that apply to you and can download them all to your calendar. The Stellic degree audit gets a **Degree progress** summary. The HUB's forms page, which is fillable PDFs you have to save and reopen, is now **Forms**: you search by what you need to do ("withdraw from one course"), and each form shows who signs it and when it's due.
- **Needs better writing, not a new layout.** Dining, housing, ID cards, Student Financial Services and the other info sites all share CMU's web template already. Their problem is how they're written and organized.
- **Left alone.** Canvas, Stellic itself and the payment portal are software CMU buys, not CMU's to redesign.

| Final exams | Find courses |
| --- | --- |
| ![Final exams](docs/finals.png) | ![Find courses](docs/courses.png) |

## What changed

- **A home page that starts with what needs you.** It greets you by your preferred name, then lists what's waiting on you, like the spring bill with its amount and due date, then today's classes. Links to your classes, support and the most-used pages sit below.
- **One layout for every page.** A sidebar with icons groups everything into seven sections, and the pages inside a section open under it. Every page has a title, one sentence on what it's for, and its content in a card.
- **Search everything with Ctrl K / ⌘K.** It covers all 43 pages and the CMU sites from the old footer.
- **Full course names everywhere**, with the course number underneath.
- **Policy moves to "Good to know".** Short expandable notes at the bottom of the page replace the sidebar boxes.
- **Things you can actually do in the demo:** plan a spring schedule with live conflict checks, register for any course by number or join its waitlist, drop, leave a waitlist, pay part of a bill, change aid permissions, and update your preferred name and pronouns. Feedback opens a prefilled issue on this project's GitHub page, since the concept isn't connected to CMU. Changes are saved in your browser. "Reset demo" in the sidebar puts everything back.
- **A light/dark toggle in the top bar**, plus a mobile layout, keyboard focus and print styles.
- **The week view catches clashes.** Classes that overlap sit side by side, outlined in red.

The colors are Carnegie Mellon's brand palette: Carnegie Red, Iron Gray and Steel Gray, with Scots Rose for red in dark mode. Type is Open Sans, with Source Serif 4 only for the Carnegie Mellon wordmark in the red bar. Both are the university's brand typefaces. The layout follows cmu.edu: square corners, flat gray panels, no shadows or tags.

| Dark mode | Schedule | Mobile |
| --- | --- | --- |
| ![Home in dark mode](docs/home-dark.png) | ![Schedule](docs/schedule.png) | ![Home on mobile](docs/home-mobile.png) |

## Every page, old and new

| Section | New page | Old SIO |
| --- | --- | --- |
| Academics | Grades and QPA | `/sio/mpa/grades/home` |
| | Degree progress | Stellic degree audit (summary) |
| | Enrollment status | `/sio/mpa/grades/enrollmentstatus` |
| | Enrollment verification | `/sio/mpa/grades/verifications` |
| | Transcripts | `/sio/mpa/grades/transcripts` |
| | Graduation and diploma | `/sio/mpa/academicinfo/graduationanddiploma` |
| Schedule | My schedule | `/sio/mpa/semesterschedule` |
| | Plan a schedule | `/sio/#schedule-plan` |
| | Final exams | Final exam schedule (16-page PDF) |
| | Find courses | Schedule of Classes (`enr-apps.as.cmu.edu`) |
| | Registration | `/sio/#schedule-registration` |
| | Important dates | Academic calendar (PDF) |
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
| | Forms | HUB Forms and Documents page |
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
