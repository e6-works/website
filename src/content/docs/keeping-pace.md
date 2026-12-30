---
title: Keeping pace with AI
description: Cognitive debt, limited attention, and how agentic pairing keeps a system understandable over time.
template: splash
---

Every system used to grow at about the speed people could type. A team could keep up, because the people who understood the code were the ones who wrote it.

That has changed. An agent can add more in a day than a team can read in a week. The software works and the demo goes well. A few months later, someone asks for a small change and nobody is sure what it will break.

**Cognitive debt is replacing technical debt.** Systems change so fast now that it is harder for engineers to understand the changes they are responsible for. Practices like code review still matter, but they were designed for a much smaller amount of code.

## What goes wrong

- **Cognitive debt.** The system grows faster than anyone could keep it in their head. Technical debt sits in the code, and an agent can help pay it down. Cognitive debt sits in the gap between the code and the people who care for it.
- **Attention deficit.** There is more to read than anyone has hours for.
- **Drift.** The code and the design slowly stop agreeing, and nobody chose it.
- **Context rot.** Agents work from notes that used to be true.
- **Subtraction neglect.** Adding is easy, and there is rarely time to take things out.

## What we do about it

We use spec-driven AI, agentic pairing, and proven enterprise practices, adapted for the realities of AI.

The spec says what we want, so agents build something close to it. Pairing covers what we learn along the way: an engineer and an agent work through each change together while it is being made.

1. **They agree on the plan.** The agent proposes one, says why, and asks when a decision belongs to a person.
2. **They build in small steps.** The engineer can change direction at any point, before much has been built on it.
3. **A second agent checks the work** against what was asked for.
4. **The agent walks the engineer through the change.** The engineer can ask why any part is the way it is, and decides when it is ready.
5. **The decisions are kept with the code.** When the two disagree, one of them gets fixed.
6. **They look for something to remove** before they add more.

We could not find tools that worked this way, so we built our own. They run in the editor, next to the code, and we use them every day.

## What we set up with your team

- **Pairing.** We work out together how engineers and agents fit into your code and your day.
- **Guardrails.** We decide with you what agents can see, what they can change, and which decisions need a person.
- **Context.** We keep plans, decisions, and rules beside the code, so people and agents work from the same facts.
- **Checking.** Tests and a separate agent check each change before an engineer signs off.

## Why it matters later

In the second year, most of the cost of a system is changing it. A team that understands its system can change it quickly and safely, with agents doing a lot of the work. We design for that year from the first week.
