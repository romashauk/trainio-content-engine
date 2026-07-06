const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, ExternalHyperlink,
        HeadingLevel, BorderStyle, ShadingType } = require("docx");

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
const quote = (text) => new Paragraph({
  children: [new TextRun({ text, italics: true })],
  indent: { left: 360 },
  shading: { type: ShadingType.CLEAR, fill: "E9F5EE" },
  border: { left: { style: BorderStyle.SINGLE, size: 18, color: "056631", space: 8 } },
  spacing: { before: 120, after: 120 }
});

const children = [
  h1("How to deal with angry patients: scripts that actually work"),
  p([t("Front matter — "), b("title tag: "), t("How to deal with angry patients: scripts that actually work · "), b("meta: "), t("Word-for-word scripts for the six moments that produce most patient anger — the bill, the wait, the refusal — plus what never to say. By care setting. · "), b("slug: "), t("how-to-deal-with-angry-patients · "), b("funnel stage: "), t("TOFU (spoke #3) · "), b("category: "), t("/blog/category/de-escalation · "), b("schema: "), t("Article + FAQPage (see 07-seo.md)")]),
  p("The voice rises, the lobby goes quiet, and your mind goes blank. Every healthcare worker knows that moment — and most were handed a policy manual instead of words that work. Scripts exist so the blank moment has a default."),
  p([b("Dealing with an angry patient means de-escalating the emotion before addressing the problem: stay calm, acknowledge the frustration as valid, listen without defending, and then offer a concrete next step."), t(" That single sequence — emotion first, problem second — sits under every script in this guide, and it's part of the bigger picture of "), link("why communication breaks down in healthcare", "https://www.trainio.ai/blog/communication-in-healthcare"), t(". Below: the method in brief, word-for-word scripts for the six moments that produce most patient anger, what never to say, and where the line is between anger and abuse.")]),
  p([b("Key takeaways")]),
  bullet([t("The rule under every script: acknowledge the emotion before explaining anything. Explanation before acknowledgment reads as defense, and defense is fuel.")]),
  bullet([t("Patient anger usually masks something quieter — fear, pain, grief, loss of control. Address the mask and you miss; address what's under it and the temperature drops.")]),
  bullet([t("The six scenarios below cover most real-world anger: the bill, the wait, the refusal, the family member, the refill, the legal threat.")]),
  bullet([t("A script you've read once is not a script you can deliver at a heart rate of 110. The words only hold up if they've been practiced out loud.")]),

  h2("What's the best way to respond to an angry patient?"),
  p("The best way to respond to an angry patient is a fixed sequence: pause and steady yourself, acknowledge the frustration as legitimate, listen until they finish, reflect back what you heard, offer a real choice, and commit to a specific next step. Resolve the emotion first; the problem only becomes solvable afterward."),
  p([mark("[IMAGE: the 6-step de-escalation sequence graphic — alt: how to deal with angry patients — the 6-step de-escalation sequence]")]),
  p([t("This sequence isn't folklore — it's the spine of two credited methods. The "), link("CALMER framework", "https://www.capc.org/blog/a-calmer-approach-how-to-manage-and-de-escalate-patient-agitation/"), t(" (Calm, Acknowledge, Listen, Mirror, Empower, Responsibility), developed at the University of Pittsburgh and "), link("piloted with standardized patients", "https://pubmed.ncbi.nlm.nih.gov/39103602/"), t(", and the AAFP's "), link("six-step quick method", "https://www.aafp.org/pubs/fpm/blogs/inpractice/entry/responding-to-upset-patients.html"), t(" both run the same direction: emotion, then solution.")]),
  p("Why that order? Clinicians have what the CALMER authors call a righting reflex — the urge to jump straight to fixing. But an explanation delivered to someone mid-anger just hands them something to argue against. Acknowledgment first is disarming in the most literal sense: it's hard to fight someone who isn't fighting back."),
  p([t("It helps to know what you're actually de-escalating. Anger is usually the visible layer over something more vulnerable — fear about a diagnosis, pain, grief, shame about a bill they can't pay, or the loss of control that comes with being a patient at all. An international consensus on agitation lists "), link("four early warning signs", "https://pubmed.ncbi.nlm.nih.gov/29535649/"), t(": inability to stay calm, motor or verbal hyperactivity, emotional tension, and difficulty communicating. Catch those, and you're often de-escalating before the shouting starts. The words below sit on top of a nonverbal layer — space, posture, one person talking — covered in our guide to "), link("the ten de-escalation techniques", "https://www.trainio.ai/blog/de-escalation-techniques-healthcare"), t(".")]),

  h2("Scripts for the six moments that produce most patient anger"),
  p("Three rules make a script work: acknowledge before you explain, never follow acknowledgment with “but” (it deletes everything before it), and end with a next step you'll actually do. Adjust the words to your voice — the structure is the part that matters."),
  h3("1. The surprise bill (front desk)"),
  p("The moment: a patient gets a number they didn't expect, in front of an audience."),
  quote("“You're right to ask about this — nobody likes a surprise on a bill. Let me pull it up so we're looking at the same thing. If something's wrong, I'll get it corrected, and if it's right, I'll walk you through exactly what it covers. Either way, you'll leave knowing what happened.”"),
  p("Why it works: it agrees with the legitimate part (the surprise, not the amount), moves the conversation to a shared object — the screen instead of each other — and commits to an outcome in both directions, which removes the suspicion that you're defending the number."),
  h3("2. The hour-long wait (lobby or phone)"),
  p("The moment: “I've been sitting here for an hour. Does anyone here care?”"),
  quote("“You have been waiting a long time, and I'd be frustrated too. Here's what I can tell you: you're next in line / the doctor is handling an emergency, and the realistic wait from here is about twenty minutes. Would you rather hold your spot, or would rebooking for tomorrow morning work better?”"),
  p([t("Why it works: it agrees with the fact (the "), link("BETA de-escalation workgroup", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3298202/"), t(" calls this fogging — there's no arguing with “you have been waiting”), replaces the unknown with a concrete estimate, and ends with a genuine choice. Choice returns the control whose loss caused the anger.")]),
  h3("3. The treatment or care refusal (nurse, aide)"),
  p("The moment: a patient or resident refuses the medication, the bath, the exercises — and bristles when pushed."),
  quote("“Okay — I'm not going to force anything. Help me understand what's making this feel wrong today. (Listen.) That makes sense. Here's what I'm worried about if we skip it, and here's what we could do instead — would the other option work for you?”"),
  p("Why it works: dropping the push removes the thing being fought. The ask-then-listen beat usually surfaces the real obstacle — nausea, fear, embarrassment — which is rarely the stated one. Consequences arrive after the acknowledgment, as concern rather than leverage."),
  h3("4. The furious family member (senior living, hospice, hospital)"),
  p("The moment: a daughter at the front desk, voice raised, after her mother's fall."),
  quote("“I'm so glad you came in, and I'm sorry this happened — if it were my mother, I'd be asking the same questions. Let me get you with the person who knows the most about what happened. Before I do: tell me everything you're seeing, because I want to make sure none of it gets lost.”"),
  p("Why it works: it allies with the anger instead of managing it — the family member's underlying fear is that nobody is taking it seriously. Inviting the full account (and writing it down) converts an adversary into a reporter. The handoff promise is specific, not “someone will call you.”"),
  h3("5. The refill that can't be filled (pharmacy, front desk)"),
  p("The moment: out of medication, out of patience, and the rule is the rule."),
  quote("“I hear you — being out of medication is stressful, and I want to get you covered. I can't fill it early; that rule isn't mine to bend. What I can do right now is call your prescriber for an override, and if I can't reach them today, here's exactly what to ask for so it's ready tomorrow.”"),
  p("Why it works: it validates the stress without apologizing for the rule, states the limit once in plain words — no policy lecture — and immediately shifts the energy to the path that exists. The BETA principle: when options narrow to fight or leave, offer a third."),
  h3("6. “I'm calling my lawyer”"),
  p("The moment: the threat arrives, usually at peak volume."),
  quote("“That's your right, and I'm not going to argue with you. What I'd like to do, regardless, is make sure your complaint is fully documented today and gets to the people who can act on it. Can we sit down so I can take down exactly what happened?”"),
  p([t("Why it works: the threat expects resistance; agreement defuses it. Moving straight to formal documentation does double duty — it takes the complaint seriously (often all that was wanted) and creates the record that protects everyone later. "), link("HPSO's risk-management guidance", "https://www.hpso.com/Resources/Strategies-for-the-Workplace/Handling-the-Angry-Patient"), t(" is blunt on this: document complaints, interventions, and outcomes every time — it deters frivolous claims and anchors the defense if one proceeds.")]),

  h2("What should you never say to an angry patient?"),
  p("The phrases that escalate are the ones that reach for control or defense: “calm down,” “it's our policy,” “there's nothing I can do,” “you'll have to…,” explaining before acknowledging, and agreement you don't mean. Each one tells the patient the conversation is about your position, not their problem."),
  p([mark("[IMAGE: never-say / say-instead phrase card — alt: what not to say to an angry patient — phrase swaps]")]),
  p("The swaps:"),
  bullet([b("“Calm down”"), t(" → say nothing; lower your own voice and slow your pace. Nobody has ever calmed down on command.")]),
  bullet([b("“It's our policy”"), t(" → “Here's the rule, and here's what I can do within it.” Policy is an explanation, never an answer.")]),
  bullet([b("“There's nothing I can do”"), t(" → “Here's what I can do.” There is always a smaller true offer: documentation, a call, an escalation, a timeline.")]),
  bullet([b("“You'll have to…”"), t(" → “The fastest way to get this fixed is…” Same instruction, no command.")]),
  bullet([b("Explaining first"), t(" → acknowledge first. The explanation survives; only its position changes.")]),
  bullet([b("Fake agreement"), t(" → honest partial agreement, or agree to disagree. People in distress detect performance instantly.")]),

  h2("When it stops being anger — and starts being abuse"),
  p("Anger at the situation is workable; abuse aimed at you is a boundary. Slurs, discriminatory language, personal degradation, and threats are not de-escalation material — name the line once, offer one path back to the conversation, and if it's crossed again, exit and report. The CALMER authors are explicit that the framework does not apply to discriminatory language, and no employer should expect staff to absorb it."),
  p("A boundary script:"),
  quote("“I want to help you with this, and I will — and I need us to do it without that language. If we can do that, I'm right here. If not, I'm going to step away and my manager will follow up.”"),
  p("Two duties follow every boundary moment. Document it — the complaint, what was said, what you did, who was told — in an incident report (administrative) or the chart (clinical), per your setting's rules. And debrief: the staff member who took the abuse needs five minutes with a lead, not a shrug and the next patient. Teams that skip the debrief teach their people that absorbing abuse is the job, and those people leave."),

  h2("Why scripts fail without practice"),
  p("Here's the honest limit of an article like this: a script you've read is not a script you can deliver with your heart pounding and a lobby watching. Under stress, people don't rise to what they've read — they fall back on what they've rehearsed."),
  p([t("So rehearse against resistance, not in your head. Read script #1 aloud and it sounds easy; deliver it to someone who interrupts, escalates, and accuses you of hiding fees, and the gap shows up immediately. That gap is the training. The billing-dispute moment this article opens with exists as a live voice roleplay — “Calm an angry patient at the desk,” a persona named Frank DeLuca who pushes back exactly the way Tuesday's patient will. You can "), link("practice the angry-patient scenario live", "https://www.trainio.ai/library?category=De-escalation%20%26%20conflict"), t(" in a browser and get scored feedback on how you handled it — with AI, not on real patients.")]),
  p("Ten minutes of that, weekly, on your setting's top three moments, and the scripts stop being words you remember and start being things you say."),

  h2("FAQ"),
  h3("How do you deal with rude patients?"),
  p("Rudeness without anger gets a lighter touch: stay professional, don't match the tone, and redirect to the task — “Let's get this sorted for you.” The acknowledge-listen-offer sequence still works when rudeness sharpens into anger. The line to hold is the same one as always: discourtesy is workable, abuse is not."),
  h3("Why do patients get so angry?"),
  p("Patient anger is almost always a second emotion. Underneath sits fear about health or money, pain, grief, embarrassment, a prior bad experience, or the loss of control that comes with being a patient. That's why acknowledgment de-escalates and explanation doesn't — the explanation answers the surface, acknowledgment answers what's underneath."),
  h3("Should you apologize to an angry patient?"),
  p("Express regret about the experience — “I'm sorry this happened” — without assigning or accepting fault, which is a clinical and legal determination. Regret validates; admission speculates. Risk-management guidance consistently supports empathy plus documentation: acknowledge the experience, record the complaint and your response."),
  h3("How do you train staff for angry patient scenarios?"),
  p("Realistic rehearsal with feedback: short role-played scenarios that push back — a peer, a standardized patient, or an AI voice persona — scored against a simple rubric (acknowledged first, no defensiveness, ended with a next step). Ten-minute weekly reps on your setting's most common moments outperform an annual workshop, because conversational skills decay without use."),

  h2("The next one is already in the parking lot"),
  p("Someone is driving toward your building right now with a bill in their glovebox, a refill that's out, or a mother on the third floor. The sequence is the same every time — acknowledge, listen, mirror, offer, commit — and the scripts above are the sequence with words already attached."),
  p([t("When you're ready to make those words automatic across your whole team, start with our guide to "), mark("[INTERNAL-LINK: how to choose a de-escalation training program — article #4, resolve when live]"), t(".")]),
];

const doc = new Document({
  styles: { default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 34, bold: true, font: "Arial", color: "121212" }, paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 27, bold: true, font: "Arial", color: "121212" }, paragraph: { spacing: { before: 220, after: 160 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 24, bold: true, font: "Arial", color: "121212" }, paragraph: { spacing: { before: 180, after: 120 }, outlineLevel: 2 } },
    ] },
  numbering: { config: [
    { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
  ] },
  sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } }, children }]
});
Packer.toBuffer(doc).then(buffer => { fs.writeFileSync(__dirname + "/article-final.docx", buffer); console.log("written"); });
