# SIO functionality audit — student tasks

Reviewed December 6, 2026. This inventories all 45 named routes in `src/nav.ts`, plus the homepage and class detail, against the current **mock** implementation. A read-only walkthrough of authenticated SIO navigation and representative pages is documented below. It did not exercise transactions, test every account state, or inspect the separate Housing Portal. All personal, financial, course, and housing data in the mock is sample data.

## Verified against authenticated SIO

The real navigation has five Academic Info links, six Course Schedule links, eleven Finances links, My Info, five Campus Life links and two Resources links. Its footer also carries more than twenty university links. These existing capabilities should remain accessible even when the redesign organizes them around tasks.

| Area | Observed current behavior | Redesign consequence |
|---|---|---|
| Home | Large undergraduate/graduate image cards, repeated alerts and shortcuts below them | Put current student tasks first; retain an easy route to the complete directory and alerts |
| Housing Assignment | Current and future residences/roommates, an unassigned state, and generic room-change guidance | Show the next step for resident, applicant, waitlisted and off-campus states; connect to the separate Housing navigator and official portal |
| Meal Plan Assignment | Term-specific plans and DineXtra activity, with add-funds action | Keep balances and transactions together, make the refresh time clear |
| ID Card | Current plans, Plaid Cash activity and add funds, card identifiers, card services and eAccounts | Preserve Plaid Cash and secure ID actions; current mock is incomplete here |
| Health Insurance | Status/requirement and handoffs to the insurance portal and support | Show status and action together, without duplicating private insurance data |
| Grades and records | Term grades/QPA, grade report, unofficial record PDF, enrollment and advisor info, verification letters, transcript ordering, diploma details | Keep official documents and status visible; explain which system fulfills each request |
| Schedule | Term calendar/list and export, course conflict requests, waitlist history; registration, planning and dropped courses are separate links | Integrate planning, section availability and registration impact while retaining every official route |
| Finances | Ledger, bank account list/default refund and payment accounts, 1098-T selection, aid and payment links | Explain balance and next action without copying banking details into a public prototype |
| Contacts | Advisor and dean contacts, maps and appointment links, plus support offices | Bring appointments into planning and help flows |
| My Info, documents, FAQ, feedback | Profile editing, document and FAQ sections, categorized feedback form | Keep account controls and feedback available; verify field-level behavior before replacing them |

No private record values, roommate names, advisor identities, balances, or bank details from the walkthrough are recorded here. Some legacy hash-route content loaded asynchronously, so those screens are inventoried from navigation rather than asserted as fully evaluated.

## Product rules

1. Every page answers: **What is true now? What can I do? What happens next? Who owns this information?**
2. One canonical source for each fact. SIO can summarize Stellic, Canvas, the registrar, Housing, and financial aid, but should link to the source, timestamp, and correct action system.
3. Show critical dates and holds only when verified and relevant. Never present sample deadlines as live.
4. Read-only rollouts can be useful. Registration, money movement, identity, housing contracts, and aid decisions require authenticated university services, audit logs, and policy review.
5. Keep the complete link directory, but replace broken links with maintained, owner-tagged destinations. Test public links automatically and review login-only links manually.
6. No AI should infer eligibility, financial hardship, disability, or academic risk from records without an approved purpose and explicit student control. Start with deterministic search and source-backed answers.

## Home and classes

| Route | What the mock does now | Student gap and next improvement | Production dependency |
|---|---|---|---|
| `/` | Welcome, two paths, today’s classes, collapsed account items, common links, feature tracker | Put genuinely time-sensitive tasks in view with due date and owner; allow dismiss/snooze and explain why an item appears. Keep nonurgent items quiet. | Verified deadlines and notification rules across systems |
| `/classes` | Lists current sample courses | Show all course essentials in one consistent format, plus missing-data and last-updated states; allow a student to pin one link per course. | SIS roster and faculty publishing ownership |
| `/classes/:code` | Course links, one sample office hour, help routes | Publish section-specific syllabus, office hours with exceptions, contact route, tutoring, and assignment sources; avoid a false “no office hours” state. | Faculty/TA publishing workflow and LMS integration |
| `/schedule` | Sample week and list of meetings/finals | Filter by term, export calendar, show room changes and canceled meetings with source/time. | Registrar schedule feed and change events |
| `/schedule/finals` | Sample final calendar and lookup | Surface conflicts, accommodation logistics, changes, and calendar export; distinguish published exam times from arrangements. | Registrar finals data; accommodations remain private |
| `/schedule/courses` | Search/filter catalog with seats, waitlist, evaluation load | Explain filters, show section-level seats/waitlist without opening course, prerequisites, reserved seats, and when availability refreshed. | Live course/seat feed; course rules and FCE rights |
| `/schedule/plan` | Add courses, conflict and unit estimate, Stellic link | Separate wish list from degree requirements; explain why a course counts, prerequisites, alternate sections, and uncertainty. | Stellic-approved audit and catalog data |
| `/schedule/registration` | Demo add/drop/waitlist | Preview impact before confirmation: unit load, timetable, prerequisites, holds, waitlist position, and tuition/aid implications where relevant. Receipt and undo window. | SIS transactional API, authorization, audit log |
| `/schedule/dates` | Calendar of sample deadlines with filtering | Source-tag deadlines, personalize by program/term, subscribe to changes, and show exceptions. | Registrar and program calendars with owners |
| `/schedule/conflicts` | Lists overlaps in planned courses | Show conflicts in the plan itself and suggest sections that resolve them; preserve separate detail view for accessibility. | Current section meeting data |
| `/schedule/waitlist` | Sample waitlist history | Put live position and action deadline beside the current registration; retain history and notification trail. | SIS waitlist events and policy |
| `/schedule/dropped` | Sample drop history | Explain transcript/refund/aid consequences at the time of the decision, then show confirmation and history. | Registrar, financial and aid rules |

## Academics and records

| Route | What the mock does now | Student gap and next improvement | Production dependency |
|---|---|---|---|
| `/academics/grades` | Term grades, QPA and transfer credit | Show posted versus pending grades, units counted in QPA versus degree, and a clear correction/contact path. | Official grade record and rules |
| `/academics/progress` | High-level ECE/BME summary and Stellic handoff | Explain each remaining requirement and next eligible courses without copying a stale audit; keep Stellic authoritative. | Approved Stellic data and versioned rules |
| `/academics/enrollment` | Term status | Show what status means for common tasks and the source date, without giving legal/aid determinations. | Registrar enrollment feed |
| `/academics/verification` | Sample verification request | Show request status, recipient, delivery method, expiry, and official service handoff. | Registrar/clearinghouse integration |
| `/academics/transcripts` | Sample ordering/history | Clarify official/unofficial, delivery and fees before ordering; show tracking and support. | Transcript vendor and secure delivery |
| `/academics/graduation` | Expected date and diploma details | Show checklist with source owners and deadlines; separate expected graduation from approved degree clearance. | Registrar, academic department, diploma vendor |

## Money and aid

| Route | What the mock does now | Student gap and next improvement | Production dependency |
|---|---|---|---|
| `/finances` | Balance with charges and pending aid | Explain due now, pending aid, future charges, holds, and next action in a reconciled ledger. | Student account and aid feed |
| `/finances/invoices` | Sample term statements | Distinguish issued statement from current balance; provide accessible PDF and change history. | Billing documents |
| `/finances/activity` | Sample transactions | Search/filter and reconcile each line to charge, payment, or aid; explain reversals. | Student account ledger |
| `/finances/pay` | Demo payment flow | Real payment only through approved provider, with amount review, processing timing, receipt, and error recovery. | Payment provider, PCI scope, audit trail |
| `/finances/bank-accounts` | Sample bank accounts | Mask account details, show verified refund destination and update status; strong re-authentication for changes. | Banking/payment provider and security review |
| `/finances/bank-activity` | Sample bank movements | Tie refund/payment status to the account ledger and settlement date. | Provider transaction events |
| `/finances/aid` | Award summary and My Student Aid link | Track requested documents, offers, action owner and status while retaining the official aid system for decisions. | Aid office-approved integration |
| `/finances/aid-permissions` | Demo Title IV authorization toggles | Explain consequences in plain language; retain signed consent history and effective date. | Official consent system and legal review |
| `/finances/loans` | Sample loan totals and limit | Source date, loan types and official servicer links; avoid personalized repayment claims from incomplete data. | Federal/aid records |
| `/finances/1098-t` | Sample tax form download | Distinguish tax years, corrections, delivery preference and official documents. | Tax document provider |
| `/finances/earnings` | Sample campus earnings | Link to payroll/W-2 and label estimates; avoid interpreting tax treatment. | Payroll integration |

## Campus life — housing is a separate redesign

| Route | What the mock does now | Student gap and next improvement | Production dependency |
|---|---|---|---|
| `/campus` | Housing, meal, card and insurance status rows | Show only relevant status with action and last refresh; direct housing to the separate task-centered experience. | Housing, dining, card and health sources |
| `/campus/housing` | Two sample assignments and static notes | Replace with resident/applicant/off-campus pathways, maintenance triage, room selection versus waitlist, rates, accommodations and contacts. Remove unverified fixed deadlines. See separate `housing-redesign` concept. | Housing portal read API, Housing Services content owner |
| `/campus/dining` | Sample blocks and DineXtra | Show current balance/refresh, locations and plan-change eligibility with official handoff. | Dining transaction feed and rules |
| `/campus/id-card` | Sample card status and lost-card action | Immediate secure freeze, confirmation, replacement steps and recovery; never simulate a real freeze in a public demo. | ID card system and strong auth |
| `/campus/health-insurance` | Sample waiver/coverage status | Show verified waiver deadline/status and consequences, then official enrollment/waiver action. | Health insurance administrator; private data handling |

## Identity and contacts

| Route | What the mock does now | Student gap and next improvement | Production dependency |
|---|---|---|---|
| `/me` | Sample personal facts | Show editable versus verified fields, where each name appears, and update confirmation. | Identity management and registrar |
| `/me/pronunciation` | Editable demo pronunciation/pronouns | Preview roster display and audience; consent and privacy controls. | Roster distribution and policy |
| `/me/identity` | Optional self-report fields | Explain purpose, access, retention and “prefer not to answer” without prefilled personal claims. | Institutional reporting and privacy review |
| `/me/family` | Sample contacts and confirmation | Separate emergency contacts from FERPA/proxy access; show exactly which data a proxy can see and when access ends. | SIS, proxy sign-in, FERPA review |
| `/me/addresses` | Sample campus/off-campus/permanent addresses | One edit flow with address type, validation, effective date, and delivery implications. | Registrar address service |
| `/me/ids` | Sample student/card identifiers | Mask sensitive identifiers, copy with feedback, and explain where each is used. | Identity/card systems |

## Documents, support and links

| Route | What the mock does now | Student gap and next improvement | Production dependency |
|---|---|---|---|
| `/documents` | Sample records and request links | Filter by purpose, show official versus sample status, delivery and expiration, and avoid redundant document copies. | Registrar, billing and secure storage |
| `/help/support` | Needs-based resource finder | Add eligibility, cost, accessibility, hours, contact and owner/last-reviewed date; use source-backed search. | Service owner maintenance |
| `/help/links` | Original links grouped as directory | Automated public link check, manual SSO verification, redirects and stale-content review; preserve every useful destination. | Owner registry and scheduled checker |
| `/help/contacts` | Offices and contacts | Route by task, hours, response expectations and escalation; allow contact corrections. | Office owners |
| `/help/forms` | Forms grouped by task | Show prerequisites, signatures, due dates, submission and status; use official workflow rather than a PDF copy when available. | Form owners and workflow APIs |
| `/help/faq` | Static answers | Attach source/updated date and related action; flag policy changes for review. | Content owner and review cadence |
| `/help/feedback` | Demo feedback | Clearly say whether anything is sent, where it goes, response expectations, and accessible alternatives. Do not promise a reader without an owned inbox. | Computing Services owner, triage workflow |

## Cross-page implementation sequence

1. **Foundation:** canonical route inventory, source/owner metadata, no dead-end links, keyboard and phone behavior, honest demo states.
2. **Read-only useful views:** course availability, actionable home tasks, verified calendar, housing navigator, aid/document status, support finder.
3. **Controlled publishing:** office hours and support content with owners, timestamps, preview and review.
4. **Transactions:** registration, payment, ID freeze, proxy permissions, housing changes only through approved authenticated services with receipts and audit logs.

The separate housing prototype deliberately does not imitate the authenticated Housing Portal or pretend to submit requests. It demonstrates the student task model and links to CMU-owned actions. Public Housing sources were checked December 6, 2026: [Housing](https://www.cmu.edu/housing/), [Resident services](https://www.cmu.edu/housing/resident-services/), [Assignments](https://www.cmu.edu/housing/resident-services/assignments.html), [Room Selection](https://www.cmu.edu/housing/roomselection/), [Apply](https://www.cmu.edu/housing/apply-for-housing/index.html), [Accommodations](https://www.cmu.edu/housing/resident-services/special-accommodations.html), [Rates](https://www.cmu.edu/housing/resident-services/rates-and-fees/index.html).
