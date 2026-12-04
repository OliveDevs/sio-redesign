# A student hub, not an account dashboard

## Home

The home page answers three questions: Where is my class? How do I get help? Is there something I need to review? It has two main paths (My classes and Support & benefits), a small agenda for today and a collapsed list of nonurgent account tasks. Full schedules, QPA, degree progress, balances and campus records stay available on their existing pages. In production, genuinely urgent holds or deadlines would interrupt this calm layout, using verified due dates and explicit severity; a bill due in a month should not be presented like an emergency.

## One course essentials format

The proposed `CourseEssentials` structure in `src/studentHub.ts` is the publishing contract for faculty or authorized course staff. Each term/section would provide:

- Course and section identifiers, named content owner, source and last-published timestamp.
- Syllabus URL; instructor and TA contact routes; course website, Canvas, Gradescope and discussion links as applicable.
- Office hours with host, local time zone, recurrence, exceptions/cancellations, location or meeting link, booking/drop-in instructions and accessible alternatives.
- How to ask for help; expected response window; approved tutoring/SI links where available.
- A short submission/extension policy summary linked to the authoritative syllabus.

The prototype shows one fictional office-hour session for 18-213 and truthful missing-data states for other classes. It does not imply faculty have published this information or that an unpublished class has no office hours. Canvas is a homepage fallback, never represented as a course-specific link. Coursework is explicitly not connected.

The production format should be a short publishing form with preview, URL validation and required field checks, plus “not applicable” choices. Publish once and reuse in SIO, Canvas and calendar feeds. Instructors retain their teaching content; students get a predictable way to locate essentials. Existing SIS and authorized LMS integrations should supply meetings and assignments rather than asking faculty to re-enter them. Proposed office-hour recurrence/time-zone fields need implementation beyond this small prototype.

## Finding support and benefits

Use student needs as labels, then reveal the service name, what it helps with, access limits and the next step. Begin with a focused category, search across all areas, and keep the complete original directory accessible. Do not infer financial hardship, disability or entitlement from academic records. The finder does not save searches or transmit them to an AI model.

Resources use real public CMU sources, reviewed December 4, 2026. Eligibility, cost, availability and instructions must be maintained by named service owners before a real university rollout. Prototype student contacts remain fictional.

Sources:
- https://www.cmu.edu/student-success/
- https://www.cmu.edu/student-success/programs/coaching.html
- https://www.cmu.edu/student-affairs/resources/cmu-pantry/
- https://www.cmu.edu/computing/software/index.html
- https://www.library.cmu.edu/services/techlending
- https://www.cmu.edu/disability-resources/
- https://www.cmu.edu/student-success/other-resources/need-advice/where-to-go-for-help.html
