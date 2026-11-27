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
// UNIT 04 SVGs
// ==========================================
writeSvg('unit-04/fig-01-conflict-performance-curve.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Conflict Level and Organizational Performance</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">The inverted-U relationship: Low vs Optimal (Functional) vs High (Dysfunctional) Conflict</text>

  <!-- Axes -->
  <line x1="100" y1="360" x2="720" y2="360" stroke="#12264F" stroke-width="2"/>
  <line x1="100" y1="360" x2="100" y2="100" stroke="#12264F" stroke-width="2"/>
  <text x="410" y="395" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Level of Conflict (Low → Optimal → High)</text>
  <text x="60" y="230" text-anchor="middle" transform="rotate(-90 60 230)" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Organizational Performance</text>

  <!-- Inverted U Curve -->
  <path d="M 120 330 C 200 310, 320 130, 410 130 C 500 130, 620 310, 700 330" fill="none" stroke="#0E9F6E" stroke-width="4"/>

  <!-- Zone A: Low Conflict (Dysfunctional) -->
  <rect x="110" y="150" width="160" height="110" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/>
  <text x="190" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#DC2626">Zone A: Apathy</text>
  <text x="190" y="195" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#7F1D1D">• Stagnant &amp; Passive</text>
  <text x="190" y="215" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#7F1D1D">• Lack of new ideas</text>
  <text x="190" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#7F1D1D">• Low responsiveness</text>

  <!-- Zone B: Optimal Conflict (Functional) -->
  <rect x="330" y="145" width="160" height="110" rx="6" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="1.5"/>
  <text x="410" y="170" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#0E9F6E">Zone B: Viable</text>
  <text x="410" y="190" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#065F46">• Innovative &amp; Creative</text>
  <text x="410" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#065F46">• Positive change</text>
  <text x="410" y="230" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#065F46">• Critical evaluation</text>

  <!-- Zone C: High Conflict (Dysfunctional) -->
  <rect x="550" y="150" width="160" height="110" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/>
  <text x="630" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#DC2626">Zone C: Chaos</text>
  <text x="630" y="195" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#7F1D1D">• Infighting &amp; Sabotage</text>
  <text x="630" y="215" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#7F1D1D">• Disrupted workflow</text>
  <text x="630" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#7F1D1D">• Low coordination</text>

  <!-- Apex Peak Marker -->
  <circle cx="410" cy="130" r="6" fill="#0E9F6E"/>
  <text x="410" y="115" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#12264F">Optimal Performance Peak</text>
</svg>`);

writeSvg('unit-04/fig-02-thomas-kilmann-grid.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Thomas-Kilmann Conflict Handling Grid</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">Five conflict management styles mapped across Assertiveness and Cooperativeness</text>

  <!-- Grid Axes -->
  <line x1="120" y1="360" x2="720" y2="360" stroke="#12264F" stroke-width="2"/>
  <line x1="120" y1="360" x2="120" y2="90" stroke="#12264F" stroke-width="2"/>
  <text x="420" y="395" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Cooperativeness (Attempting to satisfy other's concerns: Low → High)</text>
  <text x="80" y="225" text-anchor="middle" transform="rotate(-90 80 225)" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Assertiveness (Own concerns: Low → High)</text>

  <!-- Quadrant 1: Competing (Top Left) -->
  <rect x="150" y="110" width="220" height="85" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/>
  <text x="260" y="135" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#DC2626">Competing (Win-Lose)</text>
  <text x="260" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">High Assertive, Low Cooperative</text>
  <text x="260" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B">Useful in emergency / vital decisions</text>

  <!-- Quadrant 2: Collaborating (Top Right) -->
  <rect x="470" y="110" width="220" height="85" rx="6" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="580" y="135" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#0E9F6E">Collaborating (Win-Win)</text>
  <text x="580" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">High Assertive, High Cooperative</text>
  <text x="580" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B">Integrative synergy, mutual consensus</text>

  <!-- Center: Compromising (Middle) -->
  <rect x="310" y="215" width="220" height="80" rx="6" fill="#FEF3C7" stroke="#D9780A" stroke-width="1.5"/>
  <text x="420" y="240" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#D9780A">Compromising</text>
  <text x="420" y="260" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Moderate Assertive &amp; Cooperative</text>
  <text x="420" y="278" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B">Both parties give up something</text>

  <!-- Quadrant 3: Avoiding (Bottom Left) -->
  <rect x="150" y="260" width="220" height="85" rx="6" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5"/>
  <text x="260" y="285" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#475569">Avoiding (Lose-Lose)</text>
  <text x="260" y="305" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Low Assertive, Low Cooperative</text>
  <text x="260" y="325" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B">Withdrawing from trivial issues</text>

  <!-- Quadrant 4: Accommodating (Bottom Right) -->
  <rect x="470" y="260" width="220" height="85" rx="6" fill="#EEF2F6" stroke="#12264F" stroke-width="1.5"/>
  <text x="580" y="285" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">Accommodating (Lose-Win)</text>
  <text x="580" y="305" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Low Assertive, High Cooperative</text>
  <text x="580" y="325" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B">Yielding to preserve relationship</text>
</svg>`);

// ==========================================
// UNIT 04 MAP & MD
// ==========================================
fs.writeFileSync(path.join(baseNotes, 'unit-04.map.json'), JSON.stringify({
  topics: [
    { topic: "functional", heading: "Functional Conflict and Organizational Innovation" },
    { topic: "dysfunctional conflict", heading: "Dysfunctional Conflict and Destructive Dynamics" },
    { topic: "conflict management approaches", heading: "Conflict Management Approaches and Thomas-Kilmann Grid" },
    { topic: "negotiation", heading: "Negotiation Strategies: Distributive and Integrative Bargaining" },
    { topic: "causes of stress", heading: "Causes of Workplace Stress: Environmental, Organizational, and Individual" },
    { topic: "stress management", heading: "Individual and Organizational Stress Management Strategies" }
  ]
}, null, 2));

fs.writeFileSync(path.join(baseNotes, 'unit-04.md'), `## Unit overview
Conflict and stress are unavoidable realities of organizational life that directly influence team dynamics, managerial decision making, and employee health. While historical views treated all conflict as inherently disruptive, modern organizational behavior recognizes that moderate levels of conflict stimulate innovation, critical thinking, and healthy debate. This unit examines the distinction between functional (constructive) and dysfunctional (destructive) conflict, analyzes the Thomas-Kilmann conflict-handling grid, and explores distributive and integrative negotiation bargaining strategies. Additionally, the unit investigates workplace stress, diagnosing environmental, organizational, and personal stressors alongside comprehensive individual and organizational stress management interventions.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Conflict | A process that begins when one party perceives that another party has negatively affected something that the first party cares about. |
| Functional Conflict | Constructive conflict that supports organizational goals, encourages critical inquiry, and improves team performance. |
| Dysfunctional Conflict | Destructive conflict that hinders organizational performance, fosters interpersonal hostility, and disrupts teamwork. |
| Thomas-Kilmann Grid | A 2x2 behavioral model mapping conflict handling along dimensions of assertiveness and cooperativeness. |
| Distributive Bargaining | A competitive, zero-sum negotiation strategy focused on dividing up a fixed pie of resources (win-lose). |
| Integrative Bargaining | A collaborative, win-win negotiation strategy seeking mutually beneficial agreements that expand the resource pie. |
| Stress | A dynamic physiological and psychological condition in which an individual is confronted with an opportunity, demand, or resource constraint. |
| Burnout | A state of emotional, physical, and mental exhaustion caused by excessive, prolonged workplace stress. |

## Functional Conflict and Organizational Innovation
Conflict is an inevitable feature of organizational life arising from incompatible goals, differing interpretations of facts, resource competition, and interpersonal friction. Modern interactionist conflict theory posits that a completely harmonious, tranquil, and cooperative group is prone to becoming static, apathetic, and non-responsive to environmental change.

![Conflict Level and Organizational Performance](/notes-media/tu-leadership-and-organizational-behavior/unit-04/fig-01-conflict-performance-curve.svg)

**Characteristics of Functional Conflict:**
1. **Stimulates Constructive Debate:** Functional conflict challenges habitual assumptions, encouraging team members to rigorously evaluate competing alternatives.
2. **Prevents Groupthink:** When dissent is welcomed, groups avoid rubber-stamping flawed managerial decisions.
3. **Enhances Innovation:** Creative friction forces teams to synthesize opposing viewpoints into superior new products or service solutions.
4. **Clarifies Strategic Issues:** Surfacing conflicting opinions brings hidden operational bottlenecks and role ambiguities out into the open.

Types of functional conflict typically include **task conflict** (content and goals of the work) and **process conflict** (how the work gets done). When kept at low-to-moderate levels, both task and process conflict improve decision quality.

## Dysfunctional Conflict and Destructive Dynamics
When conflict exceeds optimal thresholds or shifts from objective work tasks to personal animosity, it becomes dysfunctional, eroding organizational efficiency and employee morale.

**Relationship Conflict as the Primary Driver:**
Relationship conflict focuses on interpersonal friction, personality clashes, mutual dislike, and hostility. Organizational research indicates that relationship conflict is almost universally dysfunctional. It consumes valuable emotional energy, breeds suspicion, reduces collaborative communication, and increases absenteeism and turnover.

**Organizational Costs of Dysfunctional Conflict:**
- **Communication Breakdown:** Departments form hostile silos and hoard vital operational data.
- **Resource Diversion:** Employees spend valuable working hours politicking, forming defensive coalitions, and undermining rivals rather than serving clients.
- **Project Gridlock:** Decision making stalls as warring factions veto each other's proposals.
- **Psychological Strain:** Chronic interpersonal tension leads to severe anxiety, emotional exhaustion, and burnout.

> **Key point:** Functional conflict centers on tasks and processes, whereas dysfunctional conflict invariably degenerates into emotional, relationship-based hostility.

## Conflict Management Approaches and Thomas-Kilmann Grid
Kenneth Thomas and Ralph Kilmann developed a widely adopted model identifying five conflict-handling styles based on two independent dimensions:
1. **Assertiveness:** The degree to which an individual attempts to satisfy their own concerns.
2. **Cooperativeness:** The degree to which an individual attempts to satisfy the other party's concerns.

![Thomas-Kilmann Conflict Handling Grid](/notes-media/tu-leadership-and-organizational-behavior/unit-04/fig-02-thomas-kilmann-grid.svg)

> **Mnemonic:** Remember the five Thomas-Kilmann conflict handling styles using **CC-AAA**: **C**ompeting, **C**ollaborating, **A**voiding, **A**ccommodating, and **C**ompromising.

| Conflict Style | Assertiveness / Cooperativeness | Typical Mindset | Best Applied When |
| :--- | :--- | :--- | :--- |
| **Competing** | High Assertiveness, Low Cooperativeness | Win-Lose ("My way or the highway") | Quick, decisive action is vital (emergencies, implementing unpopular cost cuts). |
| **Collaborating** | High Assertiveness, High Cooperativeness | Win-Win ("Two heads are better than one") | Both sets of concerns are too important to compromise; integrating diverse insights. |
| **Compromising** | Moderate Assertiveness & Cooperativeness | Split the Difference ("Give and take") | Goals are important but not worth disruption; reaching expedient temporary settlements. |
| **Avoiding** | Low Assertiveness, Low Cooperativeness | Lose-Lose ("Delay and withdraw") | Issue is trivial; emotions are running too high; others can resolve it better. |
| **Accommodating** | Low Assertiveness, High Cooperativeness | Lose-Win ("It matters more to you") | Preserving relational harmony is paramount; realizing personal position was wrong. |

## Negotiation Strategies: Distributive and Integrative Bargaining
Negotiation is an interpersonal or inter-group decision-making process whereby two or more parties allocate resources, resolve conflicts, and reach mutually binding agreements.

**1. Distributive Bargaining (Win-Lose / Fixed Pie):**
Distributive negotiation operates under zero-sum conditions where any gain achieved by one party represents an equal loss to the other party.
- Goal: Maximize own share of a fixed resource pie.
- Focus: Positions (rigid demands: "We will not pay a rupee more than NPR 500,000").
- Information Sharing: Low; parties conceal true reservations and withhold data.
- Relational Focus: Short-term transaction; little concern for ongoing goodwill.

**2. Integrative Bargaining (Win-Win / Expanding the Pie):**
Integrative negotiation operates under variable-sum conditions where parties collaborate to discover creative trade-offs that benefit both sides.
- Goal: Expand the pie so both parties achieve satisfactory outcomes.
- Focus: Interests (underlying needs, desires, and fears rather than fixed positions).
- Information Sharing: High; transparent disclosure of priorities and constraints.
- Relational Focus: Long-term partnership and mutual trust.

> **Example:** In a commercial lease renegotiation in Kathmandu, a retail tenant facing seasonal cash crunches negotiates with the landlord:
> - Distributive Approach: Tenant demands a 20% rent reduction; landlord refuses; talks collapse.
> - Integrative Approach: The parties agree to lower the base rent during monsoon low season in exchange for a profit-sharing percentage during the Dashain/Tihar festival peak, satisfying the tenant's cash flow needs and the landlord's annual yield.

## Causes of Workplace Stress: Environmental, Organizational, and Individual
Stress is an adaptive physiological and psychological reaction to external demands (stressors). Stressors originate across three major categories:

**1. Environmental Factors:**
Macro-environmental uncertainties that individuals cannot control:
- **Economic Uncertainty:** Inflation, fuel price volatility, and currency fluctuations in Nepal.
- **Technological Change:** Rapid automation creating fear of skill obsolescence.
- **Political Volatility:** Strikes, regulatory instability, and administrative shifts.

**2. Organizational Factors:**
Pressures originating within the workplace structure and climate:
- **Task Demands:** Excessive workload, tight deadlines, hazardous working conditions.
- **Role Demands:**
  - *Role Conflict:* Facing contradictory job expectations from multiple supervisors.
  - *Role Ambiguity:* Unclear job descriptions and unpredictable performance metrics.
  - *Role Overload:* Expected to achieve more tasks than time and capacity permit.
- **Interpersonal Demands:** Bullying, abrasive supervisors, unsupportive colleagues.
- **Organizational Structure:** Excessive bureaucracy, lack of participation, centralization.

**3. Individual Factors:**
Personal circumstances that spill over into workplace functioning:
- **Family and Financial Issues:** Marital discord, elderly dependent care, personal debt.
- **Personality Vulnerabilities:** Type A behavior patterns, external locus of control, low emotional stability.

## Individual and Organizational Stress Management Strategies
While low levels of stress (eustress) can stimulate alertness and motivation, chronic distress leads to physical illness, anxiety, burnout, and reduced job performance.

**Individual Stress Management Strategies:**
- **Time Management Techniques:** Prioritizing tasks using the Eisenhower Matrix (urgent vs. important), creating daily schedules, eliminating non-essential tasks.
- **Physical Exercise:** Aerobic activity, walking, and sports to release endorphins and lower physiological arousal.
- **Relaxation Techniques:** Deep breathing, meditation, mindfulness, and yoga to trigger the parasympathetic relaxation response.
- **Social Support Networks:** Confiding in trusted family members, mentors, and peers to receive emotional validation and practical advice.

**Organizational Stress Management Interventions:**
- **Job Redesign and Enrichment:** Increasing job autonomy, task variety, and feedback to reduce feelings of helplessness.
- **Goal Setting and Role Clarification:** Setting specific, challenging yet achievable goals with unambiguous job descriptions to eliminate role ambiguity.
- **Employee Wellness Programs:** Sponsoring on-site health screenings, gym memberships, and stress management seminars.
- **Employee Assistance Programs (EAPs):** Providing confidential counseling services for personal, financial, and psychological challenges.
- **Participative Management:** Involving employees in operational decisions to enhance their perceived locus of control.

## Beyond the Syllabus
- Technostress: Psychological exhaustion caused by constant connectivity, email overload, and digital surveillance in remote work settings.
- The Yerkes-Dodson Law of Arousal: The empirical inverted-U curve connecting physiological arousal to cognitive performance.
- Third-Party Dispute Resolution: The distinct roles of Mediators (facilitators), Arbitrators (binding judges), and Conciliators in industrial labor disputes.
- Cognitive Behavioral Coaching: Applying cognitive restructuring to identify and challenge irrational catastrophic workplace beliefs.

## Quick Revision Box
- Interactionist conflict theory views moderate levels of conflict as necessary for organizational vitality.
- Functional conflict is constructive and improves decision quality; dysfunctional conflict breeds hostility.
- Task and process conflict can be functional; relationship conflict is almost universally dysfunctional.
- The Thomas-Kilmann model maps five styles: Competing, Collaborating, Compromising, Avoiding, and Accommodating.
- Collaborating seeks win-win solutions; competing pursues win-lose; compromising splits differences.
- Distributive bargaining focuses on fixed-pie positions; integrative bargaining focuses on underlying interests.
- Stressors stem from three sources: Environmental factors, Organizational factors, and Individual factors.
- Role stressors include Role Conflict (incompatible expectations) and Role Ambiguity (unclear duties).
- Individual stress coping includes time management, physical exercise, and social support.
- Organizational stress interventions include job enrichment, clear goal setting, and wellness programs.

## Exam-Style Questions
### Short questions
1. Differentiate between functional conflict and dysfunctional conflict with workplace examples.
2. What is relationship conflict? Why is it considered dysfunctional in team settings?
3. Define distributive bargaining and integrative bargaining.
4. Distinguish between role conflict and role ambiguity.
5. What are the two underlying dimensions of the Thomas-Kilmann conflict handling grid?
6. Define burnout and identify its three core psychological symptoms.

### 5-mark questions
1. Explain the inverted-U curve relationship between conflict level and organizational performance.
2. Describe the five conflict-handling styles in the Thomas-Kilmann model, indicating when each style is most appropriate.
3. Compare distributive negotiation with integrative negotiation across four key operational dimensions.
4. Explain the major organizational causes of employee stress and outline two effective organizational stress interventions.

### 10-mark questions
1. "Conflict in organizations is neither wholly good nor wholly bad; its effect depends on how it is managed." Critically analyze this statement. Distinguish between functional and dysfunctional conflict, evaluate the Thomas-Kilmann conflict-handling styles, and recommend strategies for business leaders to manage inter-departmental conflict.
2. Define workplace stress and examine its environmental, organizational, and personal causes. Discuss the physiological, psychological, and behavioral consequences of chronic stress on employees, and propose a comprehensive stress management program for a modern service organization in Nepal.

## Model Answers
**Question: Describe the five conflict-handling styles in the Thomas-Kilmann model, indicating when each style is most appropriate. (5 marks)**

**Model Answer:**
The Thomas-Kilmann model classifies conflict handling across two behavioral dimensions: Assertiveness (satisfying own concerns) and Cooperativeness (satisfying other's concerns).

1. **Competing (High Assertiveness, Low Cooperativeness):** A power-oriented, win-lose approach. Appropriate during emergencies demanding rapid, decisive action (e.g., stopping safety violations) or implementing unpopular vital policies (cost cutting).
2. **Collaborating (High Assertiveness, High Cooperativeness):** A win-win approach seeking creative solutions satisfying both parties. Appropriate when concerns are too important to compromise and when merging diverse perspectives to build long-term consensus.
3. **Compromising (Moderate Assertiveness, Moderate Cooperativeness):** An expedient, give-and-take approach where both parties surrender something to split the difference. Appropriate when reaching temporary settlements under deadline pressure or when opponents possess equal power.
4. **Avoiding (Low Assertiveness, Low Cooperativeness):** An unassertive, lose-lose approach where the individual withdraws or postpones the issue. Appropriate when the conflict is trivial, when emotions are dangerously high, or when others can resolve the issue better.
5. **Accommodating (Low Assertiveness, High Cooperativeness):** A self-sacrificing, lose-win approach yielding to the other party's desires. Appropriate when preserving social harmony is more valuable than winning the specific issue, or when realizing one's own position was mistaken.

**Question: Compare distributive negotiation with integrative negotiation across four key operational dimensions. (10 marks)**

**Model Answer:**
1. Introduction:
Negotiation is an essential managerial competency through which interdependent parties resolve competing interests to reach binding agreements. In organizational behavior, negotiation strategies are fundamentally categorized into Distributive Bargaining and Integrative Bargaining.

2. Comprehensive Comparison across Four Dimensions:

| Dimension | Distributive Bargaining (Win-Lose) | Integrative Bargaining (Win-Win) |
| :--- | :--- | :--- |
| **1. Resource Pie Assumption** | Fixed Pie: The resource amount is finite and fixed; one party's gain requires an equal loss by the other. | Expandable Pie: Resources can be creatively expanded through trade-offs that generate mutual value. |
| **2. Primary Focus** | Positions: Parties take rigid stances ("We will not budge from NPR 1,000,000"). | Interests: Parties uncover underlying needs, goals, and values ("Why is cash flow timing critical?"). |
| **3. Information Sharing** | Low and Secretive: Information is treated as leverage; data is withheld or selectively disclosed. | High and Transparent: Open disclosure of real constraints, operational priorities, and preferences. |
| **4. Relational Orientation** | Short-Term / Adversarial: Focuses strictly on immediate transactional gain, risking future goodwill. | Long-Term / Collaborative: Invests in trust, relationship preservation, and future joint ventures. |

3. Operational Analysis:
In distributive bargaining, negotiators rely on hardball tactics, anchor offers, and stubborn concessions. This approach often leaves joint value on the table and damages long-term inter-departmental trust.
In contrast, integrative bargaining requires cognitive flexibility, active listening, and problem-solving creativity. By bundling multiple issues together (e.g., trading price for delivery speed, payment terms, or product warranties), both sides achieve higher combined utility than under positional bargaining.

4. Conclusion:
While distributive bargaining is appropriate for one-off commodity transactions with unknown parties, integrative bargaining is the superior strategy for internal organizational management, joint ventures, and long-term customer partnerships.

## Common Mistakes to Avoid
- Assuming all conflict is negative and must be eliminated immediately; moderate task conflict stimulates healthy debate and innovation.
- Using a competing style in every workplace conflict, which breeds resentment and destroys team collaboration.
- Confusing compromising with collaborating; compromising splits the difference while leaving underlying issues unresolved, whereas collaborating solves the root problem.
- Focusing on rigid bargaining positions rather than underlying interests during negotiations.
- Overlooking the fact that stress is not solely caused by excessive workload; role ambiguity and lack of autonomy are equally potent organizational stressors.`, 'utf8');

console.log('Unit 04 generated.');
