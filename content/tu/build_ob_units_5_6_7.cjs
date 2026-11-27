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
// UNIT 05 SVGs
// ==========================================
writeSvg('unit-05/fig-01-leader-vs-manager.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Leaders versus Managers: Core Complementary Roles</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">John Kotter's model contrasting Coping with Complexity versus Coping with Change</text>

  <!-- Left Box: Management (Order & Consistency) -->
  <rect x="60" y="90" width="320" height="320" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <rect x="60" y="90" width="320" height="45" rx="8" fill="#12264F"/>
  <text x="220" y="120" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">Managers: Coping with Complexity</text>

  <text x="80" y="165" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Planning &amp; Budgeting:</text>
  <text x="80" y="185" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Setting detailed operational targets, timetables, resource allocation.</text>

  <text x="80" y="220" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Organizing &amp; Staffing:</text>
  <text x="80" y="240" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Creating formal job structures, assigning personnel, monitoring hierarchy.</text>

  <text x="80" y="275" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Controlling &amp; Problem Solving:</text>
  <text x="80" y="295" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Comparing metrics against plans, identifying deviations, corrective action.</text>

  <text x="80" y="335" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Primary Outcome:</text>
  <text x="80" y="355" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#065F46">Predictability, order, stability, and operational efficiency.</text>

  <!-- Right Box: Leadership (Change & Movement) -->
  <rect x="420" y="90" width="320" height="320" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <rect x="420" y="90" width="320" height="45" rx="8" fill="#0E9F6E"/>
  <text x="580" y="120" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">Leaders: Coping with Change</text>

  <text x="440" y="165" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#065F46">Setting Direction &amp; Vision:</text>
  <text x="440" y="185" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Developing futuristic vision and transformative competitive strategies.</text>

  <text x="440" y="220" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#065F46">Aligning People:</text>
  <text x="440" y="240" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Communicating vision to build shared coalitions and team commitment.</text>

  <text x="440" y="275" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#065F46">Motivating &amp; Inspiring:</text>
  <text x="440" y="295" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Appealing to human needs and values to overcome barriers to change.</text>

  <text x="440" y="335" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#065F46">Primary Outcome:</text>
  <text x="440" y="355" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#12264F">Transformative innovation, adaptability, and strategic growth.</text>
</svg>`);

writeSvg('unit-05/fig-02-leadership-skills-taxonomy.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Robert Katz's Three-Skill Hierarchy for Leaders</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">The shifting proportion of Technical, Human, and Conceptual skills across managerial levels</text>

  <!-- Top Management -->
  <g transform="translate(100, 95)">
    <rect width="180" height="70" fill="#12264F" rx="4"/>
    <text x="90" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#ffffff">Top Management (CEO/MD)</text>
    <rect x="200" y="0" width="220" height="70" fill="#FEF3C7" stroke="#D9780A" rx="4"/>
    <text x="310" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#92400E">Conceptual Skills (High)</text>
    <rect x="430" y="0" width="140" height="70" fill="#ECFDF5" stroke="#0E9F6E" rx="4"/>
    <text x="500" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#065F46">Human (Med-High)</text>
    <rect x="580" y="0" width="50" height="70" fill="#EEF2F6" stroke="#12264F" rx="4"/>
    <text x="605" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10" fill="#64748B">Tech</text>
  </g>

  <!-- Middle Management -->
  <g transform="translate(100, 185)">
    <rect width="180" height="70" fill="#1E293B" rx="4"/>
    <text x="90" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#ffffff">Middle Management (Heads)</text>
    <rect x="200" y="0" width="130" height="70" fill="#FEF3C7" stroke="#D9780A" rx="4"/>
    <text x="265" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#92400E">Conceptual (Med)</text>
    <rect x="340" y="0" width="180" height="70" fill="#ECFDF5" stroke="#0E9F6E" rx="4"/>
    <text x="430" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#065F46">Human Skills (High)</text>
    <rect x="530" y="0" width="100" height="70" fill="#EEF2F6" stroke="#12264F" rx="4"/>
    <text x="580" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#12264F">Technical (Med)</text>
  </g>

  <!-- Supervisory Management -->
  <g transform="translate(100, 275)">
    <rect width="180" height="70" fill="#334155" rx="4"/>
    <text x="90" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#ffffff">Supervisory / Frontline</text>
    <rect x="200" y="0" width="60" height="70" fill="#FEF3C7" stroke="#D9780A" rx="4"/>
    <text x="230" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10" fill="#92400E">Conc</text>
    <rect x="270" y="0" width="150" height="70" fill="#ECFDF5" stroke="#0E9F6E" rx="4"/>
    <text x="345" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#065F46">Human (High)</text>
    <rect x="430" y="0" width="200" height="70" fill="#EEF2F6" stroke="#12264F" rx="4"/>
    <text x="530" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Technical Skills (High)</text>
  </g>

  <!-- Bottom Annotation -->
  <rect x="100" y="365" width="630" height="50" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="415" y="395" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#12264F">Core Insight: Human / Interpersonal skills remain vital and equally critical across all managerial tiers.</text>
</svg>`);

// ==========================================
// UNIT 05 MAP & MD
// ==========================================
fs.writeFileSync(path.join(baseNotes, 'unit-05.map.json'), JSON.stringify({
  topics: [
    { topic: "leaders versus managers", heading: "Leaders versus Managers: Distinct Roles and Complementary Functions" },
    { topic: "leadership effectiveness attributes", heading: "Leadership Effectiveness Attributes and Competencies" },
    { topic: "developing leadership skills", heading: "Developing Leadership Skills in Organizations" },
    { topic: "taxonomy", heading: "Yukl and Katz Taxonomy of Leadership Behaviors and Skills" },
    { topic: "innovative work behavior", heading: "Fostering Innovative Work Behavior through Leadership" }
  ]
}, null, 2));

fs.writeFileSync(path.join(baseNotes, 'unit-05.md'), `## Unit overview
Leadership is the critical interpersonal dynamic that aligns collective human energy with strategic organizational purpose. While organizations require sound management to maintain order, consistency, and operational control, they equally require visionary leadership to inspire change, foster innovation, and navigate turbulent business environments. This unit analyzes the fundamental differences and vital synergies between leaders and managers, examines core attributes and competencies that define leadership effectiveness, and investigates Robert Katz's and Gary Yukl's taxonomies of leadership skills and behaviors. Finally, it explores practical strategies for developing leadership pipelines and demonstrates how leaders actively stimulate innovative work behavior (IWB) among employees.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Leadership | The process of influencing an organized group toward accomplishing a shared vision and strategic goals. |
| Management | The process of planning, organizing, directing, and controlling resources to achieve organizational objectives efficiently. |
| Conceptual Skills | The cognitive ability to analyze complex situations, perceive systemic patterns, and anticipate long-term strategic opportunities. |
| Human Skills | Interpersonal competencies enabling a leader to communicate, motivate, empathize, and resolve conflict within teams. |
| Technical Skills | Specialized knowledge, analytical proficiency, and operational facility in specific procedures or tools. |
| Innovative Work Behavior | An employee's intentional creation, introduction, and application of novel and useful ideas within a work role. |
| Psychological Safety | A shared belief among team members that the team is safe for interpersonal risk-taking and voice without fear of ridicule. |
| Leadership Competencies | Measurable clusters of related knowledge, skills, traits, and behaviors that drive superior leadership performance. |

## Leaders versus Managers: Distinct Roles and Complementary Functions
In organizational science, the terms "leader" and "manager" are frequently conflated, yet they represent distinct behavioral systems and organizational functions. As Harvard Business School scholar John Kotter established, management is about coping with complexity, whereas leadership is about coping with change.

![Leaders versus Managers: Core Complementary Roles](/notes-media/tu-leadership-and-organizational-behavior/unit-05/fig-01-leader-vs-manager.svg)

**1. Management (Coping with Complexity):**
Without rigorous management, complex modern enterprises descend into operational chaos. Management brings order and consistency:
- Planning and Budgeting: Establishing specific targets, detailed operational steps, and allocating resources.
- Organizing and Staffing: Constructing organizational charts, drafting job descriptions, and delegating authority.
- Controlling and Problem Solving: Monitoring results against budgets, identifying variances, and implementing corrective controls.

**2. Leadership (Coping with Change):**
In rapidly changing competitive markets, doing yesterday's tasks slightly better is insufficient. Leadership drives purposeful transformation:
- Setting Direction: Developing a compelling vision of the future alongside broad strategic pathways.
- Aligning People: Communicating the vision through words and actions to secure buy-in across departments.
- Motivating and Inspiring: Energizing employees to overcome bureaucratic inertia and political obstacles through shared values.

| Dimension | Managers (Operational Order) | Leaders (Strategic Transformation) |
| :--- | :--- | :--- |
| **Primary Focus** | Systems, structures, and processes | People, vision, and strategic direction |
| **Approach to Goals** | Implements existing plans passively | Shapes and creates new future goals |
| **Source of Power** | Legitimate formal position power | Personal, referent, and expert power |
| **Time Horizon** | Short-term to medium-term operational view | Long-term futuristic strategic horizon |
| **Reaction to Change** | Maintains predictability and order | Challenges status quo and stimulates change |

> **Key point:** An enterprise with strong management but poor leadership risks bureaucratic stagnation; conversely, an enterprise with visionary leadership but deficient management risks strategic chaos. Both are essential.

## Leadership Effectiveness Attributes and Competencies
What makes a leader truly effective? Decades of empirical trait and competency research indicate that while no single universal "leadership gene" exists, effective leaders demonstrate distinct clusters of psychological and behavioral attributes.

**Core Leadership Competency Clusters:**
1. **Drive and Achievement Orientation:** High energy levels, ambition, tenacity, initiative, and proactive persistence in overcoming operational setbacks.
2. **Integrity and Authenticity:** High moral consistency between stated corporate values and private actions, fostering ethical credibility and deep employee trust.
3. **Leadership Motivation:** A genuine desire to lead, accept ultimate responsibility, and influence others toward collective goals rather than seeking personal aggrandizement.
4. **Cognitive Ability and Business Acumen:** Above-average intellect capable of synthesizing complex macroeconomic, financial, and competitive market data.
5. **Emotional Intelligence (EI):** Empathy, self-regulation, social awareness, and political savvy necessary to navigate delicate organizational coalitions.

> **Mnemonic:** Remember the core leadership competencies using **DIAL-E**: **D**rive, **I**ntegrity, **A**bility (cognitive), **L**eadership motivation, and **E**motional intelligence.

## Developing Leadership Skills in Organizations
Leadership is not merely an innate genetic gift; it is an acquirable behavioral capability that can be systematically cultivated through structured organizational interventions.

**Core Mechanisms for Leadership Development:**
- **Experiential Stretch Assignments:** Placing promising junior executives into challenging cross-functional roles (e.g., establishing a new regional branch in Nepalgunj or leading a digital core-banking migration). Learning under pressure accelerates managerial maturity.
- **Formal Leadership Training:** Classroom education and simulation workshops focusing on strategic analysis, negotiation, emotional intelligence, and crisis management.
- **Executive Coaching:** One-on-one partnerships between an executive and an experienced external coach to identify personal blind spots and refine interpersonal communication.
- **Developmental Mentoring:** Senior corporate leaders transferring tacit political wisdom, industry contacts, and organizational culture to emerging talent.
- **Action Learning Projects:** Cross-departmental leadership teams tasked with solving real, high-stakes organizational problems and presenting solutions directly to the Board of Directors.

## Yukl and Katz Taxonomy of Leadership Behaviors and Skills
To understand how leadership behaviors operate practically, scholars have developed authoritative behavioral and skill taxonomies.

![Robert Katz's Three-Skill Hierarchy for Leaders](/notes-media/tu-leadership-and-organizational-behavior/unit-05/fig-02-leadership-skills-taxonomy.svg)

**1. Robert Katz's Three-Skill Hierarchy:**
Robert Katz identified three fundamental skills required of managers, observing that their relative importance shifts across hierarchical organizational levels:
- **Technical Skills:** Specialized knowledge, proficiency in methods, tools, and technical procedures (e.g., financial modeling, software programming). Crucial for frontline supervisors; diminishes in relative importance at executive levels.
- **Human / Interpersonal Skills:** The ability to work cooperatively with people, communicate effectively, resolve conflict, and inspire trust. Crucial and equally important across all levels of management.
- **Conceptual Skills:** The cognitive capability to see the organization as a holistic system, understand inter-departmental relationships, and formulate long-term strategy. Essential for top-level corporate executives.

**2. Gary Yukl's Meta-Categories of Leadership Behavior:**
Gary Yukl integrated decades of behavioral studies into four overarching behavioral meta-categories:
1. **Task-Oriented Behaviors:** Clarifying roles, planning operational schedules, setting specific goals, and monitoring process quality (focus on operational efficiency).
2. **Relations-Oriented Behaviors:** Supporting, developing, recognizing, and empowering team members (focus on building commitment and mutual trust).
3. **Change-Oriented Behaviors:** Advocating strategic change, articulating an inspiring vision, encouraging innovative thinking, and taking calculated entrepreneurial risks.
4. **External-Oriented Behaviors:** Networking with external stakeholders, scanning the macro environment, and representing the team to senior executive boards.

## Fostering Innovative Work Behavior through Leadership
Innovative Work Behavior (IWB) encompasses an employee's deliberate generation, promotion, and realization of novel ideas to improve organizational products, services, or procedures.

**Stages of Innovative Work Behavior:**
1. **Idea Generation:** Identifying operational problems or market opportunities and conceptualizing creative solutions.
2. **Idea Promotion:** Championing the novel concept, seeking strategic sponsors, and building a supportive peer coalition.
3. **Idea Realization:** Developing a working prototype, testing feasibility, and institutionalizing the innovation into routine operations.

**How Leaders Foster Innovative Work Behavior:**
- **Creating Psychological Safety:** Establishing a non-punitive culture where employees speak up, propose unconventional ideas, and admit experimental mistakes without fear of career retaliation.
- **Providing Resource Slack and Autonomy:** Granting employees dedicated time, discretionary funding, and structural freedom to test novel concepts.
- **Recognizing and Rewarding Creative Effort:** Celebrating calculated failures that yield organizational learning rather than punishing deviations from standard operating procedures.
- **Practicing Intellectual Stimulation:** Questioning established practices, reframing assumptions, and encouraging team members to view stubborn operational challenges through fresh perspectives.

> **Example:** In a Kathmandu-based fintech enterprise, software engineers were granted four hours every Friday to experiment with machine-learning algorithms on payment routing. A junior programmer developed an automated SMS fraud detection model that reduced fraudulent transactions by 35%, which management rapidly funded into commercial production.

## Beyond the Syllabus
- Ambidextrous Leadership: The capability to balance exploratory leadership (stimulating innovation and disruption) with exploitative leadership (optimizing efficiency and routine operations).
- Distributed and Shared Leadership: Moving away from traditional heroic solo leadership toward dynamic, peer-led fluid authority structures in agile tech enterprises.
- Toxic and Destructive Leadership: Diagnosing the organizational havoc wrought by abusive supervisors, petty tyrants, and corporate psychopaths.
- Neuroleadership: Applying brain-based findings on threat-versus-reward responses to design stress-free feedback systems in modern workplaces.

## Quick Revision Box
- Management is about coping with complexity; Leadership is about coping with transformative change.
- Managers focus on planning, organizing, and controlling; leaders focus on vision, alignment, and inspiration.
- Key leadership competencies include Drive, Integrity, Cognitive ability, and Emotional intelligence.
- Robert Katz identified three core skills: Technical, Human, and Conceptual skills.
- Human skills are equally vital across all levels of the organizational hierarchy.
- Conceptual skills become increasingly dominant as an executive ascends to top management.
- Gary Yukl classified leadership into Task, Relations, Change, and External oriented behaviors.
- Innovative Work Behavior (IWB) comprises Idea Generation, Idea Promotion, and Idea Realization.
- Psychological safety is the critical cultural prerequisite for employee experimentation and innovation.
- Leaders develop skills through stretch assignments, action learning, executive coaching, and mentoring.

## Exam-Style Questions
### Short questions
1. Differentiate between a leader and a manager in terms of focus and source of power.
2. List the three managerial skills identified in Robert Katz's skill taxonomy.
3. What is Innovative Work Behavior (IWB)? State its three sequential stages.
4. Define psychological safety and explain its importance in stimulating workplace creativity.
5. Identify the four behavioral meta-categories formulated by Gary Yukl.
6. What is the role of emotional intelligence in determining leadership effectiveness?

### 5-mark questions
1. Explain John Kotter's model contrasting management (coping with complexity) and leadership (coping with change).
2. Describe Robert Katz's three-skill hierarchy and explain how the relative importance of these skills shifts across managerial levels.
3. Discuss the core competencies and personal attributes that distinguish effective organizational leaders.
4. How can leaders cultivate a climate of psychological safety that stimulates Innovative Work Behavior among employees?

### 10-mark questions
1. "Strong leaders without sound management produce chaos, while capable managers without leadership foster stagnation." Critically examine this statement. Contrast the roles of leaders and managers, analyze their complementary relationship, and evaluate how contemporary organizations in Nepal can balance both functions.
2. Explain the concept of leadership skills development. Drawing on the behavioral taxonomies of Katz and Yukl, formulate a comprehensive leadership development program for developing high-potential executives in a rapidly expanding corporate enterprise.

## Model Answers
**Question: Explain Robert Katz's three-skill hierarchy and explain how the relative importance of these skills shifts across managerial levels. (5 marks)**

**Model Answer:**
Robert Katz identified three fundamental management skills:
1. **Technical Skills:** Proficiency in specific methods, tools, analytical formulas, and operational techniques (e.g., coding, financial accounting).
2. **Human / Interpersonal Skills:** The ability to work collaboratively, communicate effectively, resolve interpersonal conflicts, and motivate individuals and groups.
3. **Conceptual Skills:** The cognitive capability to understand complex systemic interrelationships, diagnose macro-environmental shifts, and formulate long-term corporate vision.

**Shifting Proportions across Management Levels:**
- **Frontline / Supervisory Managers:** Require high technical skills to supervise direct operational tasks, high human skills to guide daily teamwork, but lower conceptual skills.
- **Middle Managers:** Act as the operational bridge; they require moderate technical proficiency, strong human skills to integrate cross-departmental efforts, and moderate conceptual capability to translate strategy into action.
- **Top Executives (CEOs, Directors):** Require exceptionally high conceptual skills to chart overall organizational strategy, high human skills to negotiate with boards and external partners, while technical operational details are delegated downward.
- **Key Insight:** Human/interpersonal skills remain constantly vital across every tier of the organizational hierarchy.

**Question: "Strong leaders without sound management produce chaos, while capable managers without leadership foster stagnation." Critically examine this statement. (10 marks)**

**Model Answer:**
1. Introduction:
Modern organizational theory recognizes that leadership and management are two distinct, complementary systems of action. While leadership focuses on establishing vision and coping with change, management focuses on implementing processes and coping with operational complexity. Both systems are vital for sustained corporate survival.

2. Management without Leadership: The Path to Stagnation:
Organizations governed by capable managers lacking visionary leadership tend to stagnate.
- Bureaucratic Rigidity: Managers excel at creating detailed budgets, standard operating procedures, and monitoring variances. However, when competitive market conditions shift, managerially dominated firms double down on outdated internal controls.
- Paralysis by Analysis: Without visionary leadership to inspire risk-taking, decisions are delayed by endless committee reviews.
- Lack of Strategic Inspiration: Employees perform compliance tasks mechanically without emotional engagement or shared corporate purpose.

3. Leadership without Management: The Path to Chaos:
Conversely, organizations driven by visionary leaders lacking competent managerial follow-through descend into operational chaos.
- Uncoordinated Initiatives: Charismatic leaders articulate bold, exciting visions, but without managerial planning, resource allocation, and timeline controls, strategic projects collapse under cost overruns.
- Operational Bottlenecks: Customer service, regulatory compliance, and day-to-day cash flows are neglected while executives chase futuristic opportunities.
- Staff Disillusionment: When grandiose executive promises fail to translate into tangible operational systems, employee trust evaporates.

4. The Synergistic Synthesis:
High-performing organizations achieve institutional synergy by balancing both functions:
- Visionary Direction coupled with Operational Discipline: Leaders establish the transformative destination; managers design the roadmaps, budgets, and milestones to reach it safely.
- Inspiring Culture backed by Equitable Compensation Systems: Leadership inspires intrinsic dedication, while management ensures equitable compensation, performance appraisal, and operational stability.

5. Conclusion:
Business enterprises in dynamic markets like Nepal must abandon the false dichotomy of choosing between leaders and managers. Developing ambidextrous organizations that marry visionary leadership with disciplined management ensures long-term innovation alongside operational excellence.

## Common Mistakes to Avoid
- Treating "leader" and "manager" as synonymous terms; managers cope with complexity, while leaders cope with change.
- Believing technical skills are the most important competency for top corporate executives; conceptual and interpersonal skills are vastly more critical.
- Assuming leadership is an innate genetic trait that cannot be taught; leadership is a developmental behavioral capability.
- Overlooking the necessity of psychological safety when attempting to drive innovative work behavior.
- Assuming management is inferior to leadership; an organization lacking solid operational management will fail regardless of visionary leadership.`, 'utf8');

console.log('Unit 05 generated.');
