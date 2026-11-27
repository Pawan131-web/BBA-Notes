const fs = require('fs');
const path = require('path');

const baseNotes = 'content/tu/notes/tu-leadership-and-organizational-behavior';
const baseMedia = 'frontend/public/notes-media/tu-leadership-and-organizational-behavior';

function writeSvg(subPath, content) {
  const fullPath = path.join(baseMedia, subPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim(), 'utf8');
}

// ==========================================
// UNIT 02 SVGs
// ==========================================
writeSvg('unit-02/fig-01-perceptual-process.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">The Perceptual Process and Influencing Factors</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">From environmental input to behavioral output: Selection, Organization, and Interpretation</text>

  <!-- Stage 1: Environmental Stimuli -->
  <rect x="50" y="100" width="140" height="110" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="120" y="135" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">1. Environmental</text>
  <text x="120" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">Stimuli</text>
  <text x="120" y="180" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Sights, Sounds, Objects, Colleagues</text>

  <!-- Arrow -->
  <line x1="190" y1="155" x2="230" y2="155" stroke="#12264F" stroke-width="3"/>
  <polygon points="230,155 220,150 220,160" fill="#12264F"/>

  <!-- Stage 2: Perceptual Filter & Selection -->
  <rect x="235" y="100" width="150" height="110" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="310" y="135" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#0E9F6E">2. Perceptual</text>
  <text x="310" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#0E9F6E">Selection</text>
  <text x="310" y="180" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Internal &amp; External Attention Filters</text>

  <!-- Arrow -->
  <line x1="385" y1="155" x2="425" y2="155" stroke="#0E9F6E" stroke-width="3"/>
  <polygon points="425,155 415,150 415,160" fill="#0E9F6E"/>

  <!-- Stage 3: Organization & Interpretation -->
  <rect x="430" y="100" width="150" height="110" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <text x="505" y="135" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#D9780A">3. Organization &amp;</text>
  <text x="505" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#D9780A">Interpretation</text>
  <text x="505" y="180" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Attribution, Categorization, Meaning</text>

  <!-- Arrow -->
  <line x1="580" y1="155" x2="620" y2="155" stroke="#D9780A" stroke-width="3"/>
  <polygon points="620,155 610,150 610,160" fill="#D9780A"/>

  <!-- Stage 4: Behavioral Output -->
  <rect x="625" y="100" width="130" height="110" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="690" y="135" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">4. Behavioral</text>
  <text x="690" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">Output</text>
  <text x="690" y="180" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Decisions, Attitudes, Actions</text>

  <!-- Lower Panel: Three Factor Clusters -->
  <rect x="50" y="240" width="705" height="180" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="400" y="265" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">Three Clusters Influencing Perceptual Selection</text>

  <rect x="75" y="280" width="200" height="120" rx="6" fill="#ffffff" stroke="#E2E8F0"/>
  <text x="175" y="305" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Perceiver Factors</text>
  <text x="175" y="330" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Attitudes &amp; Motives</text>
  <text x="175" y="350" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Interests &amp; Values</text>
  <text x="175" y="370" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Past Experience &amp; Expectation</text>

  <rect x="300" y="280" width="200" height="120" rx="6" fill="#ffffff" stroke="#E2E8F0"/>
  <text x="400" y="305" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#0E9F6E">Target Factors</text>
  <text x="400" y="330" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Novelty &amp; Contrast</text>
  <text x="400" y="350" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Motion &amp; Sounds</text>
  <text x="400" y="370" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Size, Background &amp; Proximity</text>

  <rect x="525" y="280" width="205" height="120" rx="6" fill="#ffffff" stroke="#E2E8F0"/>
  <text x="627" y="305" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#D9780A">Situation Factors</text>
  <text x="627" y="330" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Time of Interaction</text>
  <text x="627" y="350" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Work Setting / Climate</text>
  <text x="627" y="370" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">• Social Context &amp; Formality</text>
</svg>`);

writeSvg('unit-02/fig-02-attribution-theory-cube.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Harold Kelley's Attribution Theory Model</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">Determining whether employee behavior is attributed to Internal or External causes</text>

  <!-- Observation Box -->
  <rect x="300" y="85" width="200" height="50" rx="8" fill="#12264F"/>
  <text x="400" y="115" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#ffffff">Observed Behavior</text>

  <!-- Connectors -->
  <line x1="400" y1="135" x2="400" y2="160" stroke="#12264F" stroke-width="2"/>
  <line x1="160" y1="160" x2="640" y2="160" stroke="#12264F" stroke-width="2"/>
  <line x1="160" y1="160" x2="160" y2="185" stroke="#12264F" stroke-width="2"/>
  <line x1="400" y1="160" x2="400" y2="185" stroke="#12264F" stroke-width="2"/>
  <line x1="640" y1="160" x2="640" y2="185" stroke="#12264F" stroke-width="2"/>

  <!-- Three Criteria Columns -->
  <!-- 1. Distinctiveness -->
  <rect x="70" y="185" width="180" height="75" rx="6" fill="#EEF2F6" stroke="#12264F" stroke-width="1.5"/>
  <text x="160" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Distinctiveness</text>
  <text x="160" y="230" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">Does person act differently</text>
  <text x="160" y="246" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">in different situations?</text>

  <!-- 2. Consensus -->
  <rect x="310" y="185" width="180" height="75" rx="6" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="1.5"/>
  <text x="400" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#0E9F6E">Consensus</text>
  <text x="400" y="230" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">Does everyone in same</text>
  <text x="400" y="246" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">situation act this way?</text>

  <!-- 3. Consistency -->
  <rect x="550" y="185" width="180" height="75" rx="6" fill="#FEF3C7" stroke="#D9780A" stroke-width="1.5"/>
  <text x="640" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#D9780A">Consistency</text>
  <text x="640" y="230" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">Does person respond</text>
  <text x="640" y="246" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">same way over time?</text>

  <!-- Outcome Grid Box -->
  <rect x="70" y="280" width="660" height="145" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="400" y="305" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Attribution Outcome Rules</text>

  <!-- Internal Attribution Row -->
  <rect x="90" y="320" width="620" height="42" rx="4" fill="#FEF2F2" stroke="#EF4444"/>
  <text x="110" y="346" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#991B1B">INTERNAL Attribution (Ability / Effort):</text>
  <text x="400" y="346" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#374151">Low Distinctiveness + Low Consensus + High Consistency</text>

  <!-- External Attribution Row -->
  <rect x="90" y="370" width="620" height="42" rx="4" fill="#F0FDF4" stroke="#22C55E"/>
  <text x="110" y="396" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#166534">EXTERNAL Attribution (Task / Luck / Climate):</text>
  <text x="400" y="396" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#374151">High Distinctiveness + High Consensus + Low/High Consistency</text>
</svg>`);

// ==========================================
// UNIT 02 MAP & MD
// ==========================================
fs.writeFileSync(path.join(baseNotes, 'unit-02.map.json'), JSON.stringify({
  topics: [
    { topic: "perception factors", heading: "Factors Influencing Perception" },
    { topic: "attribution theory", heading: "Attribution Theory of Human Behavior" },
    { topic: "errors", heading: "Perceptual Errors and Attribution Biases" },
    { topic: "individual decision making", heading: "Individual Decision Making and Bounded Rationality" },
    { topic: "learning theories", heading: "Classical, Operant, and Social Learning Theories" },
    { topic: "behavior modification", heading: "Organizational Behavior Modification (OB Mod)" }
  ]
}, null, 2));

fs.writeFileSync(path.join(baseNotes, 'unit-02.md'), `## Unit overview
Perception and learning constitute the foundational psychological processes through which individuals make sense of their workplace environment and acquire organizational competencies. While managers often believe that employees respond objectively to organizational facts, employees in reality act based on their subjective perceptions of those facts. This unit explores the perceptual process, factors influencing perceptual selection, and Harold Kelley's attribution theory. It analyzes systematic cognitive biases and perceptual shortcuts that distort managerial evaluations. Furthermore, the unit examines the primary learning paradigms—classical conditioning, operant conditioning, and social cognitive theory—culminating in the practical application of Organizational Behavior Modification (OB Mod) to reinforce desired workplace performance.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Perception | The cognitive process through which individuals organize and interpret sensory impressions to give meaning to their environment. |
| Fundamental Attribution Error | The systematic tendency to underestimate external situational factors and overestimate internal personal factors when judging others. |
| Self-Serving Bias | The tendency for individuals to attribute personal successes to internal factors while blaming failures on external circumstances. |
| Halo Effect | Drawing a generalized positive or negative impression of an individual based on a single observed characteristic. |
| Stereotyping | Judging an individual on the basis of one's perception of the social or demographic group to which that person belongs. |
| Bounded Rationality | The cognitive reality that humans construct simplified mental models because of limitations in information processing capacity. |
| Operant Conditioning | A learning theory stating that voluntary behavior is a function of its environmental consequences. |
| Positive Reinforcement | Providing a rewarding stimulus following a desired behavior to increase the frequency of that behavior. |

## Factors Influencing Perception
Perception is not a passive reception of sensory data; rather, it is an active cognitive filter. Two managers observing the exact same performance outcome may arrive at radically divergent interpretations depending on three interacting factor clusters: the perceiver, the target, and the situation.

![The Perceptual Process and Influencing Factors](/notes-media/tu-leadership-and-organizational-behavior/unit-02/fig-01-perceptual-process.svg)

**1. Factors in the Perceiver:**
When an individual views a target, the interpretation is strongly shaped by personal characteristics:
- **Attitudes and Prejudices:** Prior positive or negative dispositions color interpretations of incoming communications.
- **Motives and Unsatisfied Needs:** Needs create selective attention; an insecure manager perceives neutral inquiries from subordinates as personal challenges to authority.
- **Interests and Career Background:** An accountant in a manufacturing firm in Hetauda notices cost variances, whereas a marketing officer notices packaging flaws.
- **Past Experience and Expectations:** Expectations create perceptual sets; individuals observe what they anticipate seeing.

**2. Factors in the Target:**
Characteristics inherent in the observed object or person influence attention:
- **Novelty and Contrast:** Unfamiliar or highly contrasting objects attract immediate attention (e.g., an employee dressing in casual clothing in a formal commercial bank).
- **Motion and Sound:** Loud, active individuals stand out against calm, quiet team members.
- **Size and Proximity:** Larger objects and individuals located nearby physically or socially are grouped together in cognitive memory.

**3. Factors in the Situation:**
The environmental context within which perception occurs influences judgment:
- **Time of Interaction:** Evaluating an email received at midnight carries different emotional weight than receiving it at midday.
- **Work Setting versus Social Setting:** Meeting a supervisor at a casual restaurant in Pokhara creates a different perceptual interpretation than meeting in an executive boardroom.

> **Mnemonic:** Remember the three perceptual factor clusters using **PTS**: **P**erceiver, **T**arget, and **S**ituation.

## Attribution Theory of Human Behavior
Attribution theory, developed by Fritz Heider and formalized by Harold Kelley, explains how individuals judge people differently depending on the meaning attributed to a given behavior. When observing an employee's performance (such as missing a project deadline), observers attempt to determine whether the behavior was internally or externally caused.

![Harold Kelley's Attribution Theory Model](/notes-media/tu-leadership-and-organizational-behavior/unit-02/fig-02-attribution-theory-cube.svg)

- **Internal Attribution:** Believing the behavior is under the personal control of the individual (attributable to low effort, lack of ability, or negligence).
- **External Attribution:** Believing the behavior was forced by environmental circumstances beyond the individual's control (equipment breakdown, monsoon road closures in Nepal, or supplier delays).

**Kelley's Three Attribution Dimensions:**
1. **Distinctiveness:** Does the employee act the same way across different tasks? If an employee performs poorly only on this specific assignment (high distinctiveness), the observer makes an external attribution. If they perform poorly across all duties (low distinctiveness), an internal attribution is drawn.
2. **Consensus:** Do other employees facing the same situation behave identically? If everyone missing the flight from Bhairahawa arrived late (high consensus), management attributes lateness to external weather conditions. If only one employee arrived late (low consensus), management infers internal negligence.
3. **Consistency:** Does the employee respond the same way over time? If an employee is consistently late every Monday morning (high consistency), internal attribution is assigned.

| Attribution Dimension | Condition | Resulting Managerial Attribution |
| :--- | :--- | :--- |
| Distinctiveness | High (Acts differently across tasks) | External Attribution (Task complexity) |
| Distinctiveness | Low (Acts poorly across all tasks) | Internal Attribution (Lack of competence) |
| Consensus | High (Peers exhibit identical behavior) | External Attribution (Systemic bottleneck) |
| Consensus | Low (Only this employee exhibits behavior) | Internal Attribution (Personal failure) |
| Consistency | High (Repeated behavior over time) | Internal Attribution (Habitual trait) |
| Consistency | Low (Unusual, rare occurrence) | External Attribution (One-off mishap) |

## Perceptual Errors and Attribution Biases
Human cognition relies on cognitive heuristics (shortcuts) to process massive sensory input rapidly. While efficient, these shortcuts introduce systematic errors and biases in managerial performance appraisal and hiring.

**1. Fundamental Attribution Error (FAE):**
The well-documented tendency for managers to underestimate the influence of external situational factors and overestimate the influence of internal dispositional factors when judging subordinates. When an employee fails to meet a sales quota, a supervisor often assumes the salesperson was lazy (internal) rather than considering rising inflation or market liquidity shortages (external).

**2. Self-Serving Bias:**
The tendency for individuals to attribute personal successes to internal factors (ability, dedication, brilliance) while blaming personal failures on external scapegoats (unfavorable regulations, bad luck, uncooperative teammates).

**3. Common Perceptual Shortcuts:**
- **Selective Perception:** Selectively absorbing information that aligns with one's existing interests, values, and background while discarding contrary facts.
- **Halo Effect:** Allowing a single favorable trait (such as pleasant appearance or punctuality) to cast an overall favorable aura over all other performance dimensions.
- **Horns Effect:** Allowing a single perceived negative attribute to color all subsequent assessments unfavorably.
- **Contrast Effects:** Evaluating an individual's characteristics by comparison with recently encountered individuals who rank higher or lower on those same characteristics.
- **Stereotyping / Categorization:** Judging someone based on their demographic group (gender, ethnicity, age, geographic origin), ignoring unique individual performance.

> **Example:** During annual appraisals at a telecommunications firm in Kathmandu, a supervisor rates a technician highly on all ten competency metrics solely because the technician arrived promptly to morning briefings (Halo effect), while ignoring unresolved customer network complaints.

## Individual Decision Making and Bounded Rationality
Organizational decision making is the cognitive process of choosing among alternatives. Traditional economic theory assumed the **Rational Decision-Making Model**, positing that decision makers possess complete information, calculate all probabilities objectively, and select the option with maximum mathematical utility.

**Herbert Simon's Bounded Rationality Model:**
In real organizations, humans operate under bounded rationality. Decision makers face three severe constraints:
1. Limited and incomplete information.
2. Cognitive processing limitations of the human brain.
3. Strict time and resource constraints.

Consequently, instead of optimizing (seeking the single absolute best alternative), managers engage in **satisficing**—selecting the first acceptable alternative that meets minimum aspiration criteria ("good enough").

**Common Biases in Decision Making:**
- **Overconfidence Bias:** Believing personal judgments and forecasts are significantly more accurate than objective probabilities warrant.
- **Anchoring Bias:** Fixating disproportionately on initial information received (the anchor) and failing to adequately adjust subsequent estimates.
- **Confirmation Bias:** Actively seeking out data that corroborates preexisting decisions while discounting disconfirming evidence.
- **Escalation of Commitment:** Pouring additional resources into a failing project despite clear negative feedback, driven by an unwillingness to admit past errors (the "sunk cost fallacy").

## Classical, Operant, and Social Learning Theories
Learning is defined as any relatively permanent change in behavior that occurs as a result of experience. OB utilizes three primary learning paradigms:

**1. Classical Conditioning (Ivan Pavlov):**
Learning occurs through stimulus-stimulus association. A neutral conditioned stimulus (CS, such as a bell) is repeatedly paired with an unconditioned stimulus (UCS, meat powder) that naturally triggers an unconditioned reflex (UCR, salivation). Eventually, the CS alone produces the conditioned response (CR). While classical conditioning explains involuntary emotional reactions (such as workplace anxiety upon hearing a harsh supervisor's footsteps), it does not explain voluntary goal-directed behaviors.

**2. Operant Conditioning (B.F. Skinner):**
Operant conditioning states that behavior is learned and sustained by its environmental consequences. Individuals repeat behaviors followed by favorable outcomes and avoid behaviors followed by unfavorable consequences.
- **Reinforcement:** Increases the probability of behavior.
  - *Positive Reinforcement:* Introducing a desirable reward (bonus, recognition) immediately following desired behavior.
  - *Negative Reinforcement:* Removing an unpleasant condition (stopping supervisor micromanagement) when the employee performs correctly.
- **Punishment:** Decreases the probability of behavior by administering an aversive consequence (suspension, formal reprimand).
- **Extinction:** Eliminating behavior by withholding all positive reinforcement that previously maintained it.

**3. Social Learning Theory (Albert Bandura):**
Social learning posits that individuals learn through observational modeling and direct cognitive experience. Employees watch mentors, supervisors, and peers, cognitively encode their actions, and reproduce the behavior if positive outcomes are anticipated.
- Core processes: Attention $\rightarrow$ Retention $\rightarrow$ Motor Reproduction $\rightarrow$ Reinforcement.

## Organizational Behavior Modification (OB Mod)
Organizational Behavior Modification (OB Mod) is the practical application of operant conditioning principles to change observable employee workplace behavior to achieve strategic performance targets.

Fred Luthans established the systematic five-step OB Mod process:
1. **Identify Critical Behaviors:** Identify the 5% to 10% of observable job behaviors that account for 70% to 80% of performance outcomes (e.g., adhering to machine safety checks).
2. **Measure Baseline Frequencies:** Record the current frequency of the targeted behavior prior to intervention.
3. **Analyze Behavioral Antecedents and Consequences (ABC Analysis):**
   - *Antecedents ($A$):* Environmental cues that prompt the behavior.
   - *Behavior ($B$):* The observable performance action.
   - *Consequences ($C$):* The current rewards or feedback maintaining the behavior.
4. **Develop and Implement an Intervention Strategy:** Apply positive reinforcement schedules (e.g., recognition tokens, spot bonuses) to reward desired performance.
5. **Evaluate Performance Improvements:** Re-measure behavior frequency to verify sustained behavioral change against baseline data.

> **Example:** A logistics depot in Birgunj observed that forklift drivers frequently skipped daily safety inspections. Management introduced an OB Mod program: drivers completing all safety checklists received immediate public recognition and monthly safety vouchers. Within eight weeks, checklist compliance rose from 42% to 96%, dramatically reducing warehouse accidents.

## Beyond the Syllabus
- Neuromarketing and Perceptual Brain Scanning: Using fMRI technology to study consumer and employee perceptual processing at subconscious neural levels.
- Algorithmic Decision-Making and AI Bias: How automated recruitment algorithms replicate human perceptual biases when trained on historical human resource data.
- Nudge Theory (Thaler & Sunstein): Designing choice architecture in workplaces to subtly alter employee behavior without forbidding options or changing economic incentives.
- Neurodiversity in Organizational Learning: Adapting training architectures for individuals with diverse neurological profiles including ADHD and autism spectrum conditions.

## Quick Revision Box
- Perception is the cognitive process of organizing and interpreting sensory impressions into meaning.
- Perceptions are shaped by three factor clusters: the perceiver, the target, and the situational context.
- Kelley's attribution theory relies on three cues: Distinctiveness, Consensus, and Consistency.
- Internal attribution occurs when distinctiveness is low, consensus is low, and consistency is high.
- Fundamental attribution error overemphasizes internal factors and underemphasizes external factors in others.
- Self-serving bias attributes personal success to internal ability and personal failure to external bad luck.
- Bounded rationality recognizes human cognitive limits, leading managers to satisfice rather than optimize.
- Operant conditioning links voluntary behavior to environmental consequences through reinforcement.
- Positive reinforcement strengthens desired behavior; punishment suppresses unwanted behavior.
- OB Mod uses a five-step model: Identify, Measure baseline, ABC analysis, Intervene, and Evaluate.

## Exam-Style Questions
### Short questions
1. Define perception and explain why objective reality and perceptual reality often differ in organizations.
2. What is the fundamental attribution error? Provide an everyday managerial example.
3. Explain the difference between positive reinforcement and negative reinforcement.
4. What is meant by satisficing in Herbert Simon's bounded rationality framework?
5. State the three criteria in Harold Kelley's attribution theory.
6. What is the halo effect? How does it distort employee performance appraisal?

### 5-mark questions
1. Explain Harold Kelley's attribution theory, detailing the conditions that lead to internal versus external attributions.
2. Describe four common perceptual shortcuts (biases) and explain their detrimental effects on managerial decision making.
3. Compare the classical rational decision-making model with Herbert Simon's bounded rationality model.
4. Explain the five steps involved in an Organizational Behavior Modification (OB Mod) program with a practical workplace example.

### 10-mark questions
1. "Managers do not respond to the world as it actually is, but to their perception of the world." Critically evaluate this statement. Discuss the perceptual process, examine the factors influencing perception, and suggest practical strategies managers can adopt to minimize perceptual errors.
2. Define learning and compare Operant Conditioning Theory with Social Learning Theory. Explain how managers can design effective positive reinforcement schedules to foster high employee productivity and safety compliance in manufacturing organizations.

## Model Answers
**Question: Explain Harold Kelley's attribution theory, detailing the conditions that lead to internal versus external attributions. (5 marks)**

**Model Answer:**
Attribution theory explains how we judge people differently depending on the meaning we assign to a given behavior. When observing employee performance, managers seek to determine whether the behavior was caused internally (under personal control) or externally (forced by outside situation).

Kelley identifies three informational cues:
1. **Distinctiveness:** Whether the individual displays different behaviors in different situations.
2. **Consensus:** Whether everyone facing a similar situation responds in the same way.
3. **Consistency:** Whether the individual responds the same way over time across repeated occasions.

**Conditions for Attributions:**
- **Internal Attribution (Ability/Effort):** Occurs when Distinctiveness is LOW (employee underperforms across all tasks), Consensus is LOW (only this employee failed), and Consistency is HIGH (employee has repeatedly failed over time). Example: An employee failing a project when all peers succeeded and who regularly misses deadlines is judged as lacking effort or competence.
- **External Attribution (Environment/System):** Occurs when Distinctiveness is HIGH (employee struggles only with this unusual software), Consensus is HIGH (all department peers also struggled), and Consistency is HIGH or LOW. Example: If power outages and software bugs affected the entire Kathmandu branch, management attributes delayed filings to external technical failure.

**Question: Compare the classical rational decision-making model with Herbert Simon's bounded rationality model. (10 marks)**

**Model Answer:**
1. Introduction:
Decision making is the cognitive process of choosing among competing alternatives to solve problems or exploit opportunities. Management theory contrasts two primary frameworks: the normative Classical Rational Decision-Making Model and the descriptive Bounded Rationality Model.

2. The Classical Rational Decision-Making Model:
The rational model assumes an idealized, fully objective decision maker.
- Assumptions:
  - Perfect knowledge: Complete information regarding all available alternatives and their consequences is known.
  - Clear, unambiguous preferences: Decision criteria can be mathematically weighted without conflict.
  - Costless calculation: The decision maker possesses infinite cognitive computational power to evaluate all possibilities.
  - Value maximization: The decision maker always selects the alternative that yields the highest theoretical payoff (optimizing).
- Limitations: In real-world business, complete information is nonexistent, future events are unpredictable, and cognitive resources are finite.

3. Herbert Simon's Bounded Rationality Model:
Herbert Simon received the Nobel Memorial Prize for proving that human decision makers operate within "bounded rationality."
- Core Concepts:
  - Cognitive and Informational Limits: Decision makers are constrained by incomplete data, time pressures, emotional states, and finite mental capacity.
  - Simplified Mental Models: Rather than attempting to process thousands of variables, managers construct stripped-down representations of problems containing only the most salient factors.
  - Satisficing: Instead of searching exhaustively for the optimal choice, decision makers evaluate alternatives sequentially until encountering the first option that satisfies minimum acceptable criteria ("good enough").
  - Use of Heuristics: Managers utilize rule-of-thumb shortcuts, which frequently introduce systematic cognitive biases such as anchoring and confirmation bias.

4. Comparative Analysis:
| Dimension | Classical Rational Model | Bounded Rationality Model |
| :--- | :--- | :--- |
| Goal | Optimization (Maximum payoff) | Satisficing (Acceptable outcome) |
| Information | Complete, perfect, costless | Incomplete, ambiguous, costly |
| Alternatives Evaluated | All possible alternatives exhaustively | Sequential search until first acceptable choice |
| Decision Environment | Certainty or predictable risk | High uncertainty and ambiguity |
| Realistic Applicability | Low (Idealized normative standard) | High (Describes real managerial behavior) |

5. Conclusion:
While the classical model provides an aspirational standard for structured technical decisions, bounded rationality accurately captures the reality of executive management. Effective leaders counter the limitations of bounded rationality by encouraging diverse team inputs, implementing standardized decision checklists, and adopting evidence-based management tools.

## Common Mistakes to Avoid
- Confusing negative reinforcement with punishment; negative reinforcement removes an unpleasant stimulus to strengthen behavior, whereas punishment introduces an aversive stimulus to weaken behavior.
- Assuming external attribution means the employee did nothing wrong; external attribution simply recognizes that environmental factors were the predominant cause.
- Believing satisficing represents laziness; satisficing is a rational adaptation to severe time and computational constraints.
- Overlooking the role of the situation when diagnosing employee performance failures.
- Forgetting that the fundamental attribution error applies to our evaluations of others, while self-serving bias applies to evaluations of ourselves.`, 'utf8');

console.log('Unit 02 generated.');

// ==========================================
// UNIT 03 SVGs
// ==========================================
writeSvg('unit-03/fig-01-big-five-model.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">The Big Five (OCEAN) Personality Framework</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">The five fundamental personality dimensions predicting workplace performance</text>

  <!-- Trait 1: Openness (O) -->
  <rect x="50" y="90" width="130" height="150" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <circle cx="115" cy="120" r="20" fill="#0E9F6E"/>
  <text x="115" y="126" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">O</text>
  <text x="115" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#065F46">Openness</text>
  <text x="115" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Curiosity, Creativity,</text>
  <text x="115" y="190" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Intellectual breadth,</text>
  <text x="115" y="205" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Novelty seeking</text>
  <text x="115" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="bold" fill="#0E9F6E">Job: Innovation, R&amp;D</text>

  <!-- Trait 2: Conscientiousness (C) -->
  <rect x="195" y="90" width="130" height="150" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <circle cx="260" cy="120" r="20" fill="#12264F"/>
  <text x="260" y="126" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">C</text>
  <text x="260" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Conscientious</text>
  <text x="260" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Discipline, Reliability,</text>
  <text x="260" y="190" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Organization, Effort,</text>
  <text x="260" y="205" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Goal focus</text>
  <text x="260" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="bold" fill="#12264F">Top Predictor Overall</text>

  <!-- Trait 3: Extraversion (E) -->
  <rect x="340" y="90" width="130" height="150" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <circle cx="405" cy="120" r="20" fill="#D9780A"/>
  <text x="405" y="126" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">E</text>
  <text x="405" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#92400E">Extraversion</text>
  <text x="405" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Sociability, Energy,</text>
  <text x="405" y="190" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Assertiveness, Warmth,</text>
  <text x="405" y="205" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Expressiveness</text>
  <text x="405" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="bold" fill="#D9780A">Job: Sales, PR, Leadership</text>

  <!-- Trait 4: Agreeableness (A) -->
  <rect x="485" y="90" width="130" height="150" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <circle cx="550" cy="120" r="20" fill="#0E9F6E"/>
  <text x="550" y="126" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">A</text>
  <text x="550" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#065F46">Agreeable</text>
  <text x="550" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Cooperation, Trust,</text>
  <text x="550" y="190" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Empathy, Kindness,</text>
  <text x="550" y="205" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Helpfulness</text>
  <text x="550" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="bold" fill="#0E9F6E">Job: Customer Support</text>

  <!-- Trait 5: Neuroticism / Emotional Stability (N) -->
  <rect x="630" y="90" width="130" height="150" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <circle cx="695" cy="120" r="20" fill="#12264F"/>
  <text x="695" y="126" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">N</text>
  <text x="695" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Stability</text>
  <text x="695" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Calmness, Poise,</text>
  <text x="695" y="190" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Low anxiety, Stress</text>
  <text x="695" y="205" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">resilience</text>
  <text x="695" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="bold" fill="#12264F">Job: High-Stress Roles</text>

  <!-- Bottom Matrix / Synthesis -->
  <rect x="50" y="260" width="710" height="160" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="400" y="285" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Organizational Applications of the Big Five</text>
  <text x="400" y="310" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">• Conscientiousness consistently predicts overall job performance across all occupations.</text>
  <text x="400" y="335" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">• Extraversion strongly predicts leadership emergence, sales productivity, and team presentation effectiveness.</text>
  <text x="400" y="360" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">• Openness to Experience predicts training proficiency, adaptive innovation, and strategic organizational change.</text>
  <text x="400" y="385" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">• Agreeableness enhances team harmony, reduces conflict, and predicts superior customer service delivery.</text>
  <text x="400" y="410" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">• Emotional Stability predicts job satisfaction, lower burnout, and composed crisis decision-making.</text>
</svg>`);

writeSvg('unit-03/fig-02-job-satisfaction-performance.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Job Satisfaction: Determinants and Performance Outcomes</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">The integrative model connecting workplace facets, satisfaction attitude, and behavioral consequences</text>

  <!-- Left Column: Core Determinants -->
  <rect x="50" y="90" width="200" height="320" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="150" y="120" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">Core Facet</text>
  <text x="150" y="140" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">Determinants</text>
  
  <rect x="65" y="160" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="150" y="185" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">1. The Work Itself (Meaning)</text>

  <rect x="65" y="210" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="150" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">2. Equitable Pay &amp; Rewards</text>

  <rect x="65" y="260" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="150" y="285" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">3. Promotion Opportunities</text>

  <rect x="65" y="310" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="150" y="335" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">4. Supportive Supervision</text>

  <rect x="65" y="360" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="150" y="385" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">5. Friendly Co-workers</text>

  <!-- Center Arrow -->
  <line x1="255" y1="250" x2="305" y2="250" stroke="#12264F" stroke-width="3"/>
  <polygon points="305,250 295,245 295,255" fill="#12264F"/>

  <!-- Center Box: Job Satisfaction Attitude -->
  <rect x="310" y="180" width="180" height="140" rx="10" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="3"/>
  <text x="400" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#0E9F6E">JOB</text>
  <text x="400" y="250" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#0E9F6E">SATISFACTION</text>
  <text x="400" y="280" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#065F46">Overall Evaluative</text>
  <text x="400" y="300" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#065F46">State of Mind</text>

  <!-- Right Arrow -->
  <line x1="495" y1="250" x2="545" y2="250" stroke="#0E9F6E" stroke-width="3"/>
  <polygon points="545,250 535,245 535,255" fill="#0E9F6E"/>

  <!-- Right Column: Performance Outcomes -->
  <rect x="550" y="90" width="200" height="320" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <text x="650" y="120" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#D9780A">Organizational</text>
  <text x="650" y="140" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#D9780A">Outcomes</text>

  <rect x="565" y="160" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="650" y="185" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#15803D">▲ Higher Task Performance</text>

  <rect x="565" y="210" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="650" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#15803D">▲ Stronger OCB (Citizenship)</text>

  <rect x="565" y="260" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="650" y="285" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#15803D">▲ Customer Satisfaction</text>

  <rect x="565" y="310" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="650" y="335" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#B91C1C">▼ Reduced Absenteeism</text>

  <rect x="565" y="360" width="170" height="40" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="650" y="385" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#B91C1C">▼ Lower Employee Turnover</text>
</svg>`);

// ==========================================
// UNIT 03 MAP & MD
// ==========================================
fs.writeFileSync(path.join(baseNotes, 'unit-03.map.json'), JSON.stringify({
  topics: [
    { topic: "personality determinants", heading: "Determinants of Personality" },
    { topic: "Big Five traits", heading: "The Big Five Personality Traits Model" },
    { topic: "workplace personality attributes", heading: "Major Personality Attributes Influencing Workplace Behavior" },
    { topic: "measuring job satisfaction", heading: "Measuring Job Satisfaction and its Causes" },
    { topic: "employee performance", heading: "Impact of Job Satisfaction on Employee Performance" }
  ]
}, null, 2));

fs.writeFileSync(path.join(baseNotes, 'unit-03.md'), `## Unit overview
Personality and job satisfaction are two central determinants of how employees approach tasks, interact with peers, and fulfill organizational goals. Personality represents the enduring psychological structure that makes each individual unique, dictating behavioral patterns across varied situations. Job satisfaction represents an employee's overall evaluative attitude toward their work experiences. This unit investigates the nature-versus-nurture determinants of personality, details the Big Five personality traits framework, and analyzes key personality attributes including locus of control, Machiavellianism, self-esteem, self-monitoring, and risk taking. Finally, it examines quantitative methods for measuring job satisfaction, its organizational causes, and its profound empirical impact on productivity, organizational citizenship behavior (OCB), absenteeism, and employee turnover.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Personality | The dynamic psychological organization within an individual determining characteristic behavioral and thought patterns. |
| Heredity Approach | The perspective arguing that ultimate personality determinants reside in genetic and biological inheritance. |
| Locus of Control | The degree to which individuals believe they control their own destiny (internal) versus external forces (external). |
| Machiavellianism | The degree to which an individual is pragmatic, emotionally detached, and believes that the ends justify the means. |
| Self-Monitoring | An individual's ability to adjust their behavior to external, situational, and interpersonal cues. |
| Job Satisfaction | A positive emotional state resulting from the appraisal of one's job experiences and workplace conditions. |
| Organizational Citizenship Behavior | Discretionary, non-mandated behavior that supports the social and psychological environment of the organization. |
| Counterproductive Work Behavior | Intentional employee actions that harm the organization, colleagues, or property (e.g., sabotage, theft, withdrawal). |

## Determinants of Personality
Personality represents the totality of an individual's psychological traits and behaviors. A central debate in behavioral science concerns the determinants of personality: whether personality is determined by nature (heredity) or nurture (environment and situation).

**1. Heredity (Biological Factors):**
Heredity refers to biological and genetic factors determined at conception. Research involving identical twins reared apart indicates that heredity accounts for approximately 40% to 50% of personality variance, including physical temperament, facial features, energy levels, and biological rhythms.

**2. Environmental Factors:**
While genetic inheritance sets outer boundaries, environmental forces shape personality development:
- **Culture:** The overarching cultural norms, values, and traditions of society (e.g., collectivism and respect for elders in Nepali culture foster cooperative, humble personality traits).
- **Family and Socialization:** Early childhood experiences, parental affection, socio-economic status, and peer group socialization heavily influence moral frameworks and interpersonal trust.
- **Life Experiences:** Significant milestones such as formal education, career failures, marriage, and trauma continue to refine personality traits throughout adulthood.

**3. Situational Factors:**
Situations exert differing constraints on personality expression. In "strong situations" (such as a formal army inspection or a strict board meeting), explicit behavioral rules suppress individual differences. In "weak situations" (such as open-ended creative brainstorming), underlying personality traits manifest freely.

> **Mnemonic:** Remember the determinants of personality using **HES**: **H**eredity, **E**nvironment, and **S**ituation.

## The Big Five Personality Traits Model
Decades of lexical and psychometric research have converged on the **Five-Factor Model (Big Five)** as the definitive taxonomy of human personality.

![The Big Five (OCEAN) Personality Framework](/notes-media/tu-leadership-and-organizational-behavior/unit-03/fig-01-big-five-model.svg)

> **Mnemonic:** Remember the Big Five traits using the acronym **OCEAN**: **O**penness, **C**onscientiousness, **E**xtraversion, **A**greeableness, and **N**euroticism.

| Trait Dimension | Low Characteristics | High Characteristics | Workplace Relevance |
| :--- | :--- | :--- | :--- |
| **Openness to Experience** | Conventional, narrow interests, resistant to change | Creative, intellectually curious, imaginative, flexible | Predicts training proficiency and strategic adaptability. |
| **Conscientiousness** | Impulsive, disorganized, unreliable, procrastinating | Disciplined, organized, dependable, thorough, goal-driven | The strongest and most consistent overall predictor of job performance. |
| **Extraversion** | Introverted, reserved, quiet, reflective, independent | Sociable, assertive, energetic, talkative, enthusiastic | Strongly predicts sales productivity and leadership emergence. |
| **Agreeableness** | Cynical, suspicious, combative, critical, manipulative | Cooperative, trusting, warm, empathetic, forgiving | Highly valuable in customer service, healthcare, and team collaboration. |
| **Neuroticism / Stability** | Anxious, insecure, emotionally reactive, depressed | Calm, self-confident, poised, resilient under pressure | Predicts high job satisfaction, lower stress, and composed crisis response. |

> **Key point:** Among the Big Five dimensions, **Conscientiousness** is recognized across global management research as the single most universal predictor of job performance across virtually every occupational category.

## Major Personality Attributes Influencing Workplace Behavior
Beyond the Big Five, organizational psychologists identify specific personality attributes that directly influence managerial decision making, ethical choices, and leadership effectiveness.

**1. Locus of Control:**
- **Internal Locus of Control:** Individuals believe they are masters of their own destiny. They attribute successes to hard work and failures to lack of effort. Internals exhibit higher job satisfaction, take career initiative, and adapt well to participative leadership.
- **External Locus of Control:** Individuals believe their lives are governed by outside forces (fate, luck, powerful bosses, astrology). Externals are more compliant, prefer structured directive supervision, and often experience higher job stress.

**2. Machiavellianism (Mach):**
Named after Niccolò Machiavelli, Machiavellianism measures an individual's pragmatic detachment and belief that "the end justifies the means." High-Machs are cool, calculating, highly persuasive, and flourish in unstructured negotiations where face-to-face bargaining occurs without rigid formal rules.

**3. Narcissism:**
A grandiose sense of self-importance, excessive need for admiration, and a sense of entitlement. While narcissistic executives may exhibit charismatic leadership in media interviews, their self-centeredness often destroys collaborative team trust and leads to reckless acquisitions.

**4. Self-Monitoring:**
The ability to adjust one's behavior to external, situational cues.
- *High Self-Monitors:* Highly sensitive to social cues; they act like "social chameleons," adjusting behavior according to their audience. They receive more promotions and excel in public relations and diplomatic roles.
- *Low Self-Monitors:* Display true dispositions regardless of context; they value absolute consistency over social diplomacy.

**5. Risk Propensity:**
An individual's willingness to take chances and make swift decisions with incomplete information. High-risk managers excel in volatile startup ventures and financial trading in Kathmandu, whereas low-risk managers excel in compliance auditing and accounting.

**6. Type A versus Type B Personality:**
- *Type A:* Aggressively involved in a chronic, unremitting struggle to achieve more in less time; impatient, multitasking, competitive, prone to cardiovascular stress.
- *Type B:* Relaxed, patient, reflective, rarely rushed by deadlines; capable of balanced long-term strategic contemplation.

## Measuring Job Satisfaction and its Causes
Job satisfaction is an employee's cognitive and emotional evaluation of their workplace experience. Organizations measure job satisfaction periodically to diagnose organizational climate and curb employee turnover.

![Job Satisfaction: Determinants and Performance Outcomes](/notes-media/tu-leadership-and-organizational-behavior/unit-03/fig-02-job-satisfaction-performance.svg)

**Measurement Methodologies:**
1. **Single Global Rating Method:** Asking a single all-encompassing question (e.g., "All things considered, how satisfied are you with your job on a scale of 1 to 5?"). Surprisingly, this method is empirically as valid as lengthy multi-item surveys due to its holistic nature.
2. **Summation of Job Facets Method:** Deconstructs the job into specific operational dimensions using standardized psychometric instruments:
   - *Job Descriptive Index (JDI):* Measures satisfaction across five distinct facets: the work itself, current pay, promotion opportunities, supervision quality, and co-worker relationships.
   - *Minnesota Satisfaction Questionnaire (MSQ):* Evaluates 20 specific job facets.

**Primary Causes of Job Satisfaction:**
- **The Work Itself (Intrinsic Nature):** Job autonomy, skill variety, task significance, and constructive feedback (the strongest overall driver of satisfaction).
- **Equitable Compensation:** Fair, competitive pay perceived as commensurate with effort and market benchmarks.
- **Promotion Opportunities:** Perceptions of fairness and upward mobility based on merit.
- **Supportive Leadership:** Supervisors who provide clear direction, emotional support, constructive feedback, and participative consultation.
- **Positive Social Climate:** Collaborative, friendly colleagues fostering social belongingness.

## Impact of Job Satisfaction on Employee Performance
Satisfied employees produce measurable organizational dividends across multiple performance metrics.

**1. Job Satisfaction and Task Performance:**
Empirical meta-analyses demonstrate a moderate-to-strong positive correlation ($r \approx 0.30$) between job satisfaction and individual task performance. The historical debate ("Does satisfaction cause performance, or does performance cause satisfaction?") is resolved by recognizing that satisfaction fosters performance, especially when high performance is rewarded fairly.

**2. Job Satisfaction and Organizational Citizenship Behavior (OCB):**
Satisfied employees exhibit high OCB—discretionary, voluntary behaviors beyond official job descriptions, such as mentoring junior colleagues, working overtime during emergencies without complaint, and speaking positively about the firm in public.

**3. Job Satisfaction and Customer Satisfaction:**
In service organizations (banks, airlines, hospitals, tourism), satisfied front-line employees provide warmer, more responsive service. This employee satisfaction spills over into customer loyalty and repeat business.

**4. Job Satisfaction, Absenteeism, and Turnover:**
- **Absenteeism:** Moderately negative correlation. Dissatisfied employees are more likely to take casual leave for minor ailments.
- **Turnover:** Strong negative correlation. Dissatisfied employees actively search for alternative employment. High turnover imposes severe recruitment and retraining expenses on Nepali businesses.

**The Exit-Voice-Loyalty-Neglect (EVLN) Framework:**
When employees are dissatisfied with working conditions, they respond in one of four distinct behavioral quadrants:
1. **Exit (Active & Destructive):** Leaving the organization, resigning, or seeking a transfer.
2. **Voice (Active & Constructive):** Actively attempting to improve conditions through constructive suggestions, union discussions, or speaking up to management.
3. **Loyalty (Passive & Constructive):** Passively waiting for conditions to improve, defending the organization against external criticism, and trusting management.
4. **Neglect (Passive & Destructive):** Passively allowing conditions to worsen through chronic absenteeism, reduced effort, tardiness, and increased error rates.

## Beyond the Syllabus
- The Genetic Basis of Job Satisfaction: Longitudinal twin studies indicating that up to 30% of variance in job satisfaction is attributable to genetic temperament.
- Psychological Capital (PsyCap): The synergistic developmental state composed of Hope, Efficacy, Resilience, and Optimism (HERO).
- Remote Work and Digital Alienation: How telecommuting and isolation affect employee identification and job satisfaction post-pandemic.
- Core Self-Evaluations (CSE): The meta-trait combining self-esteem, generalized self-efficacy, locus of control, and emotional stability.

## Quick Revision Box
- Personality is determined by the interaction of Heredity, Environmental culture, and Situational constraints.
- The Big Five (OCEAN) traits are Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism.
- Conscientiousness is the most consistent and universal predictor of job performance across all occupations.
- Internal locus of control attributes outcomes to personal effort; external attributes outcomes to luck and fate.
- High-Mach individuals are pragmatic, emotionally detached, and believe the ends justify the means.
- High self-monitors adapt behavior to social cues; low self-monitors behave consistently across all situations.
- Job satisfaction is measured via Single Global Ratings or multi-facet instruments like the Job Descriptive Index (JDI).
- The work itself (job challenge and autonomy) is the primary driver of intrinsic job satisfaction.
- The EVLN framework categorizes responses to dissatisfaction into Exit, Voice, Loyalty, and Neglect.
- High job satisfaction drives higher task performance, stronger OCB, lower absenteeism, and reduced turnover.

## Exam-Style Questions
### Short questions
1. Define personality and state the heredity-versus-environment debate.
2. List the Big Five personality traits represented by the acronym OCEAN.
3. Distinguish between an internal and external locus of control.
4. What is Machiavellianism? In what types of organizational settings do high-Machs excel?
5. Differentiate between Type A and Type B personalities.
6. What is Organizational Citizenship Behavior (OCB)? Give two examples.

### 5-mark questions
1. Explain the Big Five personality framework and analyze which dimensions best predict managerial performance.
2. Discuss the five core job facets measured by the Job Descriptive Index (JDI). Which facet has the strongest relationship with overall job satisfaction?
3. Explain the Exit-Voice-Loyalty-Neglect (EVLN) model of employee responses to job dissatisfaction.
4. Differentiate between high and low self-monitors and explain their respective workplace advantages.

### 10-mark questions
1. "Personality traits significantly influence how individuals perform and adapt in organizational roles." Critically examine this statement. Detail the Big Five personality dimensions and discuss how understanding personality attributes (such as locus of control and self-monitoring) assists managers in recruitment, team design, and leadership.
2. Define job satisfaction and explain its major determinants. Analyze the relationship between job satisfaction and employee performance, absenteeism, and turnover, providing strategic recommendations for managers in Nepal to enhance workplace morale.

## Model Answers
**Question: Explain the Exit-Voice-Loyalty-Neglect (EVLN) model of employee responses to job dissatisfaction. (5 marks)**

**Model Answer:**
The EVLN framework, developed by Caryl Rusbult and colleagues, classifies employee responses to job dissatisfaction along two dimensions: Constructive vs. Destructive and Active vs. Passive.

1. **Exit (Active / Destructive):** The employee actively directs behavior toward leaving the organization. This includes looking for a new position, updating resumes, resigning, or asking for inter-branch transfers. It permanently severs the employment relationship and costs the firm institutional memory.
2. **Voice (Active / Constructive):** The employee actively and constructively attempts to improve conditions. Behaviors include proposing solutions to management, filing formal grievances, discussing problems with supervisors, and union negotiation. Voice allows management to diagnose and rectify underlying operational problems.
3. **Loyalty (Passive / Constructive):** The employee passively but optimistically waits for conditions to improve. They demonstrate organizational commitment by speaking well of the company to outsiders and trusting management to do the right thing without taking direct action.
4. **Neglect (Passive / Destructive):** The employee passively allows workplace conditions to deteriorate. Behaviors include chronic lateness, excessive absenteeism, reduced effort, psychological withdrawal, and higher error rates. Neglect is insidious because it often goes undetected longer than exit.

**Question: Define job satisfaction and explain its major determinants. Analyze the relationship between job satisfaction and employee performance, absenteeism, and turnover. (10 marks)**

**Model Answer:**
1. Definition of Job Satisfaction:
Job satisfaction is an evaluative cognitive and affective attitude that an employee holds toward their work. It represents a pleasurable emotional state resulting from the appraisal of one's job experiences, working conditions, and organizational relationships.

2. Major Determinants of Job Satisfaction:
Extensive organizational research identifies five core determinants (facets):
- **The Work Itself:** Challenging, varied, and autonomous tasks provide intrinsic fulfillment. Meaningful work that provides responsibility and feedback is the single most powerful driver of overall job satisfaction.
- **Equitable Compensation:** Pay and benefits must be perceived as fair, transparent, and commensurate with job demands and market standards. While pay attracts talent, it functions primarily as a hygiene factor.
- **Promotion Opportunities:** Fair avenues for career advancement, merit-based growth, and skill acquisition.
- **Supportive Supervision:** Supervisors who provide clear direction, emotional support, constructive feedback, and participative consultation.
- **Co-worker Relationships:** Competent, collaborative, and socially supportive peers who build team cohesion and a positive workplace climate.

3. Impact on Key Organizational Outcomes:
- **Task Performance:** There is a moderate-to-strong positive relationship between job satisfaction and task productivity. Satisfied employees expend higher discretionary energy, exhibit creative problem solving, and demonstrate commitment. Furthermore, satisfied employees exhibit higher Organizational Citizenship Behavior (OCB)—helping colleagues and promoting the organization.
- **Absenteeism:** A consistent negative correlation exists. Dissatisfied employees are significantly more likely to take casual leave and "sick days" to escape stressful workplace conditions. However, the correlation is moderated by organizational absence policies and economic necessity.
- **Turnover:** A strong negative correlation exists. Voluntary turnover is directly driven by job dissatisfaction, mediated by job search intentions. In competitive sectors in Nepal, such as commercial banking and IT, losing skilled personnel incurs substantial recruitment, training, and opportunity costs.

4. Managerial Recommendations:
To cultivate high job satisfaction, leadership must design enriched jobs featuring autonomy and skill variety, maintain transparent merit-based promotions, train supervisors in human relations and emotional intelligence, and build a collaborative culture that recognizes both individual and team achievements.

## Common Mistakes to Avoid
- Assuming happy workers are automatically productive workers; while satisfaction correlates with performance, the relationship is moderated by job design and reward equity.
- Treating personality as completely malleable; adult personality traits are remarkably stable over time due to strong genetic and developmental roots.
- Believing high-Mach individuals make poor employees; high-Machs excel in negotiation, mergers, and competitive sales where emotional detachment is advantageous.
- Confusing Voice (constructive complaint) with Neglect (passive sabotage).
- Relying exclusively on pay increases to solve low job satisfaction, ignoring the superior importance of work design, recognition, and supervisory support.`, 'utf8');

console.log('Unit 03 generated.');
