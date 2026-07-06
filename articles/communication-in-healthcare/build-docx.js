const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType,
        LevelFormat, ExternalHyperlink, HeadingLevel, BorderStyle, WidthType, ShadingType } = require("docx");

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const CW = 9360;

const t = (text, opts = {}) => new TextRun({ text, ...opts });
const b = (text) => new TextRun({ text, bold: true });
const mark = (text) => new TextRun({ text, bold: true, shading: { type: ShadingType.CLEAR, fill: "FFF3BF" } });
const link = (text, url) => new ExternalHyperlink({ children: [new TextRun({ text, style: "Hyperlink" })], link: url });
const p = (children, opts = {}) => new Paragraph({ children: Array.isArray(children) ? children : [t(children)], ...opts });
const h1 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [t(text)] });
const h2 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [t(text)] });
const h3 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [t(text)] });
const bullet = (children) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, children });
const num = (children) => new Paragraph({ numbering: { reference: "numbers", level: 0 }, children });

function row3(cells, widths, header = false) {
  return new TableRow({
    children: cells.map((c, i) => new TableCell({
      borders, width: { size: widths[i], type: WidthType.DXA },
      shading: header ? { fill: "E9F5EE", type: ShadingType.CLEAR } : undefined,
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({ children: Array.isArray(c) ? c : [header ? b(c) : t(c)] })]
    }))
  });
}
const W3 = [2200, 4760, 2400];
const table3 = (rows) => new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: W3, rows });

const children = [
  h1("Communication in healthcare: why it fails, what it costs, and how teams train it"),
  p([t("Front matter — "), b("title tag: "), t("Communication in healthcare: why it fails & how to train it · "), b("meta: "), t("Why communication in healthcare fails, what failures cost — and how teams train the skill with practice and feedback, not lectures. A guide for care teams. · "), b("slug: "), t("communication-in-healthcare · "), b("funnel stage: "), t("TOFU (cluster hub) · "), b("schema: "), t("Article + FAQPage + HowTo (see 07-seo.md)")]),
  p([t("It's 4 p.m. at a hospital front desk. A patient gets a bill he didn't expect, raises his voice, and the new rep — three weeks in, never trained for this — says the wrong thing. Thirty seconds later there's a formal complaint forming, and nobody in that lobby would call it a clinical error. It was a communication failure, and it was preventable.")]),
  p([b("Communication in healthcare is the exchange of information between care staff, patients, families, and each other — spoken, nonverbal, written, and digital — that makes care safe, coordinated, and trusted."), t(" This guide covers why it matters, where it breaks, what the breakage costs, and how teams build the skill on purpose instead of hoping experience delivers it.")]),
  p([b("Key takeaways")]),
  bullet([t("Communication failures contributed to 30% of US malpractice cases in a five-year national analysis — including 1,744 deaths and $1.7 billion in costs. This is a patient-safety problem, not a soft-skills nicety.")]),
  bullet([t("Most failures are systemic: handoffs, hierarchy, time pressure, and emotional load — not careless individuals.")]),
  bullet([t("The skills involved are finite and learnable, and they're the same for a nurse, an aide, and a front-desk rep; only the scenarios differ.")]),
  bullet([t("Communication is trained the way clinical skills are trained: realistic practice, feedback against a rubric, repetition. Lectures alone don't change what staff say under pressure.")]),
  bullet([t("Teams that practice can measure the result on their own scoreboard — complaints, survey scores, and first-90-day turnover.")]),

  h2("Why is communication important in healthcare?"),
  p([t("Communication is important in healthcare because nearly everything that goes right — accurate diagnoses, safe handoffs, treatment plans patients actually follow — depends on information moving clearly between people. When it moves badly, the result is medical error, lost trust, staff burnout, and complaints. Communication quality is, in practice, a clinical and financial variable.")]),
  p([t("The evidence is direct. According to a "), link("2023 rapid review in BMC Health Services Research", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10464255/"), t(", verbal and non-verbal communication strategies positively affected every patient-centred outcome studied in older patients, from satisfaction to self-management. And according to a "), link("2008 study in CMAJ", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2396356/"), t(", patients who experience communication problems face a significantly higher risk of preventable adverse events — most of them drug-related.")]),
  p([t("It's also graded in public. "), link("HCAHPS, the CMS patient-experience survey", "https://www.cms.gov/medicare/quality/initiatives/hospital-quality-initiative/hcahps-patients-perspectives-care-survey"), t(", asks patients directly how well nurses and doctors communicated, and the scores feed hospital payment programs. Outside hospitals, the same dynamic runs through CAHPS Hospice surveys, Google reviews, and family word-of-mouth. Staff feel it too — being on the wrong end of daily conflict without the skills to handle it is a fast route to burnout and a resignation letter.")]),
  p([t("None of this is news to anyone who has run a unit or an agency. What's newer is treating communication as an operational capability you build, rather than a personality trait you hire for. That shift is the subject of this guide.")]),

  h2("What are the types of communication in healthcare?"),
  p([t("Healthcare communication takes six main forms: patient–provider, team (interdisciplinary), family and caregiver, written and documentation, digital, and nonverbal. Most care moments combine several at once — a discharge conversation is verbal, nonverbal, and written in the same five minutes, which is part of why it fails so often.")]),
  bullet([b("Patient–provider communication"), t(" — explaining a diagnosis, asking about symptoms, checking understanding. The make-or-break version happens under pressure: a resident refusing medication, a patient disputing a bill.")]),
  bullet([b("Team communication"), t(" — handoffs between shifts, escalations from aide to nurse, coordination between front desk and clinical staff. This is where information falls through gaps between people.")]),
  bullet([b("Family and caregiver communication"), t(" — the update call after a fall, the hospice conversation with a daughter who isn't ready. Families judge whole organizations on these conversations.")]),
  bullet([b("Written and documentation"), t(" — charts, care plans, discharge instructions, incident notes. Written communication is what survives a survey or a dispute.")]),
  bullet([b("Digital communication"), t(" — portals, secure messages, telehealth. Convenient, and easy to misread without tone or body language.")]),
  bullet([b("Nonverbal communication"), t(" — posture, eye contact, tone. Patients read it before a word lands; when it contradicts the words, they believe the nonverbal.")]),

  h2("What does poor communication in healthcare cost?"),
  p([t("Poor communication in healthcare costs lives, money, and reputation in measurable amounts: it's implicated in a substantial share of medical errors, in malpractice payouts, and in the everyday losses — complaints, churned clients, resignations — that never make a headline but decide an organization's year.")]),
  table3([
    row3(["Cost", "Evidence", "Who feels it"], W3, true),
    row3(["Medical errors and patient harm", [t("Patients with communication problems face significantly higher risk of preventable adverse events ("), link("CMAJ, 2008", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2396356/"), t(")")], "Patients, clinical leaders, risk officers"], W3),
    row3(["Malpractice exposure", [link("CRICO Strategies", "https://www.rmf.harvard.edu/News-and-Blog/In-the-News-Home/In-the-News/2016/February/Communication-failures-linked-to-1744-deaths-in-five-years"), t(" analyzed 23,000 malpractice cases (2009–2013): communication failures were a factor in 30% of them, including 1,744 deaths and $1.7 billion in costs")], "The whole organization"], W3),
    row3(["Accreditation findings", [t("Ineffective communication is among the most frequently cited root causes of sentinel events reported to "), link("The Joint Commission", "https://www.ncbi.nlm.nih.gov/books/NBK564388/")], "Quality and compliance teams"], W3),
    row3(["Complaints and reviews", "A mishandled front-desk or family conversation becomes a grievance or a 1-star review (ask any office manager what one of those does to a week)", "Administrators, marketing, morale"], W3),
    row3(["Client and patient churn", "In home care and private-pay settings, one bad conversation in someone's kitchen ends the contract", "Owners, schedulers"], W3),
    row3(["Staff turnover", "New hires quit after the hard conversation nobody prepared them for; the org pays to recruit and retrain", "Everyone left on the schedule"], W3),
  ]),
  p([t("The bottom rows rarely appear in safety literature, but if you operate a senior living community or a home care agency, they're the rows you budget around. A complaint after a fall, an angry-patient moment "), mark("[INTERNAL-LINK: scripts for handling angry patients — lateral spoke #3]"), t(" going wrong at the desk — these are communication costs as surely as a medication error is.")]),

  h2("Why communication fails — and why it's rarely a people problem"),
  p([t("The instinct after a failure is to find the person who said the wrong thing. The evidence points elsewhere: communication breaks where the system makes it hard to communicate, and the same person who failed at 3 a.m. in a hallway succeeds at 10 a.m. in a quiet room.")]),
  p([mark("[IMAGE: diagram of six systemic failure points (handoffs, hierarchy, time pressure, jargon, emotional load, no practice) — alt: why communication fails in healthcare — six systemic failure points]")]),
  p([t("The recurring failure points:")]),
  bullet([b("Handoffs and transitions."), t(" Shift changes, unit transfers, discharge. Information compresses, context drops, and the receiving person doesn't know what they don't know.")]),
  bullet([b("Hierarchy."), t(" Aides, techs, and junior staff see problems first and speak up last. If raising a concern feels risky, the concern arrives late or never.")]),
  bullet([b("Time pressure."), t(" A rushed discharge explanation saves four minutes and buys a readmission. Compression is a system choice, not a character flaw.")]),
  bullet([b("Jargon and health literacy."), t(" Staff explain in clinical language; patients nod and understand half. The gap surfaces later as a missed medication or a no-show.")]),
  bullet([b("Emotional load."), t(" Anger and grief change how people hear and speak. The hardest conversations in healthcare are emotional first and informational second — and they're exactly the ones staff never get to rehearse.")]),
  bullet([b("No practice."), t(" This is the root one. Most staff have been told what good communication looks like. Far fewer have ever practiced the angry-family conversation with someone watching who could give them feedback.")]),
  p([t("Fixing the first five takes process work: structured handoffs, psychological safety, staffing that isn't a stretch. The sixth has a direct fix. It's also the one most organizations skip.")]),

  h2("The communication skills healthcare teams actually need"),
  p([t("The skill set is finite, learnable, and largely the same across roles — a charge nurse and a dental front-desk coordinator need the same core moves in different scenarios. Treating these as trainable skills, rather than traits, is what separates teams that improve from teams that hire and hope.")]),
  table3([
    row3(["Skill", "What it looks like in practice", "Where it gets tested"], W3, true),
    row3(["Active listening", "Letting the speaker finish; reflecting back what you heard before answering", "An anxious family meeting; a guarded intake"], W3),
    row3(["Plain language and teach-back", "“Tell me how you'll take this when you're home” — then fixing the gaps", "Discharge, medication changes, consent"], W3),
    row3(["Empathy under pressure", "Acknowledging the feeling before defending the policy", "A billing dispute at the desk; a complaint call"], W3),
    row3(["De-escalation", [t("Lowering your pace and tone; naming the frustration; offering a path forward "), link("de-escalation techniques for healthcare workers", "https://www.trainio.ai/blog/de-escalation-techniques-healthcare")], "An agitated client; a furious daughter"], W3),
    row3(["Structured handoffs (SBAR)", "Situation, background, assessment, recommendation — in that order, every time", "Shift change; calling a physician at 2 a.m."], W3),
    row3(["Nonverbal congruence", "Sitting down, open posture, eye contact that matches the words", "Bad-news conversations; dementia care"], W3),
    row3(["Asking for the hard thing", "Requesting the copay, addressing the refusal, setting the boundary — clearly and kindly", "Collections, care refusals, family demands"], W3),
  ]),
  p([t("Note what's absent: charisma. None of these depend on being a “people person”. They're behaviors, which means they can be rehearsed, observed, scored, and improved.")]),

  h2("How do you train communication skills in healthcare?"),
  p([t("Communication skills are trained the way clinical skills are trained: demonstration, then deliberate practice in realistic scenarios, then specific feedback against a defined standard, then repetition until the behavior holds under stress. Awareness alone — a lecture, a slideshow, a policy memo — reliably fails to change what staff actually say under pressure.")]),
  p([t("Nobody learns CPR from a PowerPoint. Healthcare already accepts that hands need reps; conversation is the same kind of skill. The training options differ mainly in how much realistic practice they deliver per dollar and per hour — and most training budgets, frankly, buy the first row of this table and call it done:")]),
  p([mark("[IMAGE: comparison graphic of five training methods by practice realism vs scalability — alt: how to train communication skills in healthcare — training methods compared]")]),
  table3([
    row3(["Method", "What it builds", "The limitation"], W3, true),
    row3(["Lectures and e-learning", "Shared vocabulary and awareness", "Knowledge, not skill — nothing changes under pressure"], W3),
    row3(["Workshops with peer role-play", "Real practice and discussion", "Doesn't scale; colleagues go easy on each other; one session a year"], W3),
    row3(["Standardized-patient simulation", "The gold standard of realism, with trained actors", "Cost and logistics limit it to a few roles, a few times"], W3),
    row3(["AI voice roleplay", "Unlimited realistic practice with instant rubric-based feedback", "Simulation, not a real human — best as the rep-building layer, paired with live coaching"], W3),
    row3(["Reinforcement drills (teach-back, SBAR)", "Daily habits that keep skills warm", "Maintains skill; doesn't build it from zero"], W3),
  ]),
  p([t("The pattern across methods: practice plus feedback is the active ingredient. "), link("TeamSTEPPS", "https://www.ahrq.gov/teamstepps-program/index.html"), t(", AHRQ's evidence-based curriculum for healthcare team communication, is built on exactly that — practiced tools and simulation, not lectures.")]),
  p([t("What's changed recently is the economics of the practice layer. A front-desk rep can now rehearse a billing-dispute conversation with a realistic voice persona that argues back, and get scored feedback in minutes — with AI, not on real patients. Trainio's scenario library has over 1,000 of these conversations across care settings; you can "), link("try a live roleplay scenario", "https://www.trainio.ai/library"), t(" in a browser to see what practice-based training feels like.")]),
  p([t("Whichever mix you choose, weigh four things: realism under pressure, feedback quality, documentation for surveyors, and cost per practice rep.")]),

  h2("How to build a communication training program: 6 steps"),
  p([t("A communication training program doesn't require a budget line the size of an LMS rollout. It requires deciding what good sounds like and creating reps. A team can start this quarter:")]),
  h3("1. List the ten hardest conversations, by role"),
  p([t("Not generic “communication” — the actual moments: the surprise bill, the medication refusal, the update call after a fall. Each role gets its own list.")]),
  h3("2. Define what passing sounds like"),
  p([t("A short rubric per conversation: acknowledged the emotion, stated the policy plainly, offered a next step. If you can't score it, you can't train it.")]),
  h3("3. Schedule short practice reps, not annual events"),
  p([t("Ten minutes of rehearsal weekly beats a yearly workshop. Skills decay; cadence beats intensity.")]),
  h3("4. Give feedback on every rep"),
  p([t("Practice without feedback just rehearses existing habits. Score against the rubric — a manager, a peer, or an AI can hold the standard, as long as it's the same standard every time.")]),
  h3("5. Document the scores"),
  p([t("Rubric results and transcripts become competency records — evidence for surveyors, and a coaching map showing exactly who needs help with what.")]),
  h3("6. Measure your scoreboard, not completion rates"),
  p([t("Complaints, CAHPS or satisfaction scores, first-90-day turnover, incident reports. Training completion is an input; these are the outputs.")]),

  h2("FAQ"),
  h3("What is effective communication in healthcare?"),
  p([t("Effective communication in healthcare is information exchange that the receiver actually understands and can act on — confirmed, not assumed. In practice it means plain language, active listening, checking understanding with techniques like teach-back, and matching tone and body language to the message, especially under emotional pressure.")]),
  h3("What's the difference between patient communication and team communication?"),
  p([t("Patient communication happens between staff and patients or families — explaining, listening, de-escalating, checking understanding. Team communication happens between colleagues — handoffs, escalations, coordination across roles and shifts. They fail differently: patient communication usually breaks on emotion and jargon; team communication breaks on structure and hierarchy.")]),
  h3("What are examples of poor communication in healthcare?"),
  p([t("A discharge explanation rushed into ninety seconds, a medication change that never reaches the night shift, an aide who notices decline but doesn't feel entitled to report it, a front-desk rep who answers a billing complaint with policy instead of acknowledgment. Each is ordinary, daily, and preventable with structure and practice.")]),
  h3("How often should healthcare teams practice communication skills?"),
  p([t("Short and regular beats long and rare: ten to fifteen minutes of scenario practice per week, with feedback, outperforms an annual workshop because conversational skills decay without reps. High-turnover roles need practice built into onboarding — before the first real hard conversation, not after the first complaint.")]),

  h2("The conversations are coming either way"),
  p([t("Somewhere in your organization this week, a family will get hard news, a patient will dispute a bill, and a new hire will face a conversation nobody rehearsed with them. Communication in healthcare fails on predictable lines — handoffs, hierarchy, pressure, emotion — and it improves the same way every skill improves: defined standards, realistic practice, honest feedback, repetition.")]),
  p([t("The teams that treat conversation as a trainable skill get the compounding returns: fewer complaints, better survey scores, new hires who make it past 90 days. When you're ready to compare the training options in detail, start with our guide to "), mark("[INTERNAL-LINK: how to choose a de-escalation training program — down-funnel spoke #4]"), t(".")]),
];

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 34, bold: true, font: "Arial", color: "121212" },
        paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 27, bold: true, font: "Arial", color: "121212" },
        paragraph: { spacing: { before: 220, after: 160 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 24, bold: true, font: "Arial", color: "121212" }, paragraph: { spacing: { before: 180, after: 120 }, outlineLevel: 2 } },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children
  }]
});

Packer.toBuffer(doc).then(buffer => { fs.writeFileSync(__dirname + "/article-final.docx", buffer); console.log("written"); });
