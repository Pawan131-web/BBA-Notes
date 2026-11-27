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
// UNIT 06 SVGs
// ==========================================
writeSvg('unit-06/fig-01-fiedler-contingency-model.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Fred Fiedler's Contingency Leadership Model</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">Matching Leader LPC Orientation with Situational Favorableness across 8 Octants</text>

  <!-- Situational Dimensions Headers -->
  <rect x="50" y="85" width="700" height="90" rx="6" fill="#EEF2F6" stroke="#12264F" stroke-width="1.5"/>
  <text x="400" y="108" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Three Situational Favorableness Dimensions</text>
  <text x="160" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">• Leader-Member Relations (Good vs Poor)</text>
  <text x="160" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">• Task Structure (Structured vs Unstructured)</text>
  <text x="460" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">• Position Power (Strong vs Weak)</text>

  <!-- 3 Performance Match Zones -->
  <!-- Zone 1: Highly Favorable -->
  <rect x="50" y="190" width="220" height="150" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="160" y="215" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#0E9F6E">Highly Favorable</text>
  <text x="160" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#065F46">Octants I, II, III</text>
  <text x="160" y="260" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Good relations, structured task,</text>
  <text x="160" y="275" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">strong formal power.</text>
  <rect x="65" y="295" width="190" height="35" rx="4" fill="#12264F"/>
  <text x="160" y="318" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#ffffff">Best: Task-Oriented (Low LPC)</text>

  <!-- Zone 2: Moderately Favorable -->
  <rect x="290" y="190" width="220" height="150" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <text x="400" y="215" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#D9780A">Moderately Favorable</text>
  <text x="400" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#92400E">Octants IV, V, VI, VII</text>
  <text x="400" y="260" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Mixed relations, moderate task</text>
  <text x="400" y="275" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">structure or weak power.</text>
  <rect x="305" y="295" width="190" height="35" rx="4" fill="#D9780A"/>
  <text x="400" y="318" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#ffffff">Best: Relations-Oriented (High LPC)</text>

  <!-- Zone 3: Highly Unfavorable -->
  <rect x="530" y="190" width="220" height="150" rx="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
  <text x="640" y="215" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#DC2626">Highly Unfavorable</text>
  <text x="640" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#991B1B">Octant VIII</text>
  <text x="640" y="260" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Poor relations, unstructured task,</text>
  <text x="640" y="275" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">weak position power.</text>
  <rect x="545" y="295" width="190" height="35" rx="4" fill="#12264F"/>
  <text x="640" y="318" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#ffffff">Best: Task-Oriented (Low LPC)</text>

  <!-- Bottom Core Axiom -->
  <rect x="50" y="360" width="700" height="60" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="400" y="385" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">Fiedler's Core Axiom:</text>
  <text x="400" y="405" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#4B5563">Leadership style is fixed. To improve effectiveness, either change the situation or change the leader.</text>
</svg>`);

writeSvg('unit-06/fig-02-path-goal-theory.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Robert House's Path-Goal Leadership Theory</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">Leader behaviors clear the motivational path to achieve employee satisfaction and performance</text>

  <!-- Leader Behaviors (Left) -->
  <rect x="50" y="90" width="200" height="230" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="150" y="118" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">Leader Behaviors</text>
  <text x="70" y="145" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">1. Directive</text>
  <text x="70" y="165" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B">(Explicit guidance &amp; rules)</text>
  <text x="70" y="195" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">2. Supportive</text>
  <text x="70" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B">(Warmth &amp; well-being)</text>
  <text x="70" y="245" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">3. Participative</text>
  <text x="70" y="265" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B">(Consults &amp; seeks inputs)</text>
  <text x="70" y="295" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">4. Achievement-Oriented</text>

  <!-- Arrow -->
  <line x1="250" y1="205" x2="300" y2="205" stroke="#12264F" stroke-width="3"/>
  <polygon points="300,205 290,200 290,210" fill="#12264F"/>

  <!-- Contingency Factors (Center) -->
  <rect x="305" y="90" width="220" height="230" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <text x="415" y="118" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#D9780A">Contingency Factors</text>

  <rect x="320" y="135" width="190" height="75" rx="4" fill="#ffffff" stroke="#E2E8F0"/>
  <text x="415" y="155" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#12264F">Subordinate Characteristics</text>
  <text x="415" y="175" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">• Locus of Control</text>
  <text x="415" y="195" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">• Experience &amp; Perceived Ability</text>

  <rect x="320" y="225" width="190" height="75" rx="4" fill="#ffffff" stroke="#E2E8F0"/>
  <text x="415" y="245" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#12264F">Environmental Contingencies</text>
  <text x="415" y="265" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">• Task Structure</text>
  <text x="415" y="285" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">• Formal Authority &amp; Team Norms</text>

  <!-- Arrow -->
  <line x1="525" y1="205" x2="575" y2="205" stroke="#0E9F6E" stroke-width="3"/>
  <polygon points="575,205 565,200 565,210" fill="#0E9F6E"/>

  <!-- Performance Outcomes (Right) -->
  <rect x="580" y="90" width="170" height="230" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="665" y="118" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#0E9F6E">Target Outcomes</text>
  <text x="665" y="160" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#065F46">1. Effort Expectancy</text>
  <text x="665" y="180" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">(Path Cleared)</text>
  <text x="665" y="215" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#065F46">2. Job Satisfaction</text>
  <text x="665" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">(Needs Met)</text>
  <text x="665" y="270" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#065F46">3. High Performance</text>
  <text x="665" y="290" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">(Goals Achieved)</text>

  <!-- Path-Goal Mechanism Banner -->
  <rect x="50" y="340" width="700" height="75" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="400" y="365" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" fill="#12264F">The Path-Goal Motivational Mechanism</text>
  <text x="400" y="388" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#334155">Leader clarifies the path to rewards → Removes obstacles &amp; roadblocks → Increases personal satisfaction.</text>
</svg>`);

// ==========================================
// UNIT 06 MAP & MD
// ==========================================
fs.writeFileSync(path.join(baseNotes, 'unit-06.map.json'), JSON.stringify({
  topics: [
    { topic: "Fiedler's contingency", heading: "Fiedler's Contingency Model of Leadership" },
    { topic: "path-goal", heading: "House's Path-Goal Theory of Leadership" },
    { topic: "transformational", heading: "Transformational Leadership and the 4 Is" },
    { topic: "charismatic", heading: "Charismatic Leadership Theory and Ethical Challenges" },
    { topic: "servant", heading: "Servant Leadership Principles and Practice" },
    { topic: "team leadership theories", heading: "Team Leadership Theories and Collaborative Governance" }
  ]
}, null, 2));

fs.writeFileSync(path.join(baseNotes, 'unit-06.md'), `## Unit overview
Leadership effectiveness cannot be explained by static universal traits alone; it is dynamically determined by the fit between leadership styles and situational contingencies. Over decades of organizational research, leadership theory has evolved from classical contingency models to contemporary paradigms that emphasize vision, ethical stewardship, and shared team governance. This unit examines the two landmark contingency theories: Fred Fiedler's Contingency Model and Robert House's Path-Goal Theory. It then evaluates contemporary leadership frameworks, analyzing Bernard Bass's Transformational Leadership Model (the Four Is), Charismatic Leadership and its ethical dark side, Robert Greenleaf's Servant Leadership, and modern collaborative Team Leadership theories.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Least Preferred Co-worker (LPC) | Fiedler's psychometric questionnaire measuring whether a leader is fundamentally task-oriented (low LPC) or relationship-oriented (high LPC). |
| Situational Favorableness | The degree to which a situation gives a leader control and influence, determined by leader-member relations, task structure, and position power. |
| Path-Goal Theory | A contingency theory stating that a leader's primary duty is to clarify the path to goals and remove operational roadblocks. |
| Transformational Leadership | Leadership that inspires followers to transcend personal self-interest for the collective good through vision and intellectual stimulation. |
| Transactional Leadership | Leadership that guides followers toward established goals by clarifying roles and using extrinsic rewards and penalties. |
| Charismatic Leadership | Leadership driven by followers' perceptions of heroic, extraordinary vision, personal risk-taking, and magnetic communication. |
| Servant Leadership | A leadership philosophy prioritizing the ethical growth, empowerment, and well-being of followers and community stakeholders. |
| Shared Team Leadership | A dynamic, mutual influence process among team members where leadership responsibilities rotate based on expertise. |

## Fiedler's Contingency Model of Leadership
Fred Fiedler developed the first comprehensive contingency theory of leadership, asserting that effective group performance depends on the proper match between a leader's style of interacting with subordinates and the degree to which the situation gives control and influence to the leader.

![Fred Fiedler's Contingency Leadership Model](/notes-media/tu-leadership-and-organizational-behavior/unit-06/fig-01-fiedler-contingency-model.svg)

**1. Identifying Leadership Style (LPC Scale):**
Fiedler posited that an individual's leadership style is an enduring personal trait that remains fixed. He measured this using the **Least Preferred Co-worker (LPC)** scale, asking leaders to describe the one colleague they least enjoyed working with:
- **Low LPC Score (Task-Oriented):** Describes the least preferred co-worker in harsh, critical terms. The leader finds satisfaction strictly in task accomplishment; interpersonal relationships are secondary.
- **High LPC Score (Relationship-Oriented):** Describes the least preferred co-worker in relatively favorable, forgiving terms. The leader values interpersonal harmony and social connection above raw task output.

**2. Diagnosing Situational Favorableness:**
Fiedler evaluated situations across three diagnostic dimensions:
1. **Leader-Member Relations:** The degree of mutual confidence, trust, and respect between followers and the leader (Good vs. Poor).
2. **Task Structure:** The degree to which job assignments are routinized and procedures clearly documented (Structured vs. Unstructured).
3. **Position Power:** The degree of formal authority derived from organizational rank to hire, fire, discipline, and reward (Strong vs. Weak).

Combining these dimensions creates eight situational octants:
- **Highly Favorable Conditions (Octants I, II, III):** Good relations, structured tasks, strong position power. Low-LPC (task-oriented) leaders perform best because followers require clear operational guidance.
- **Moderately Favorable Conditions (Octants IV, V, VI, VII):** Ambiguous tasks or lukewarm relations. High-LPC (relationship-oriented) leaders perform best by utilizing diplomacy and interpersonal warmth to resolve conflict.
- **Highly Unfavorable Conditions (Octant VIII):** Poor relations, unstructured tasks, weak position power. Low-LPC (task-oriented) leaders perform best because a crisis demands authoritative task directives.

> **Key point:** Because Fiedler viewed leadership style as fixed, leadership effectiveness can only be improved in two ways: either engineer the situation to match the leader, or reassign the leader to a matching situation.

## House's Path-Goal Theory of Leadership
Developed by Robert House, Path-Goal Theory extracts core concepts from the Expectancy Theory of Motivation, asserting that a leader's primary function is to assist followers in attaining their goals and providing necessary direction and support to ensure their goals are compatible with organizational objectives.

![Robert House's Path-Goal Leadership Theory](/notes-media/tu-leadership-and-organizational-behavior/unit-06/fig-02-path-goal-theory.svg)

Unlike Fiedler, House viewed leadership styles as flexible behaviors that leaders can adapt according to situational contingencies.

**Four Leader Behaviors:**
1. **Directive Leadership:** Giving specific instructions, scheduling work, and establishing clear performance standards. Best when tasks are ambiguous or complex.
2. **Supportive Leadership:** Displaying genuine warmth, friendliness, and concern for followers' psychological well-being. Best when tasks are repetitive, stressful, or dangerous.
3. **Participative Leadership:** Consulting with subordinates, seeking their opinions, and incorporating their suggestions into decision making. Best when subordinates possess internal locus of control and high task expertise.
4. **Achievement-Oriented Leadership:** Setting challenging performance goals, expecting peak excellence, and showing confidence in subordinates' abilities. Best when subordinates are ambitious and tasks require creative mastery.

**Contingency Variables:**
- **Subordinate Characteristics:** Locus of control, perceived ability, and experience.
- **Environmental Factors:** Task structure, formal authority systems, and primary work group norms.

> **Mnemonic:** Remember the four Path-Goal leadership behaviors using **D-SPA**: **D**irective, **S**upportive, **P**articipative, and **A**chievement-oriented.

## Transformational Leadership and the 4 Is
Bernard Bass and Bruce Avolio expanded on James MacGregor Burns' work to formulate the **Full Range Leadership Model**, contrasting Transactional and Transformational leadership.

**Transactional versus Transformational Leadership:**
- **Transactional Leaders:** Guide or motivate followers in the direction of established goals by clarifying role and task requirements. Operates through contingent reward (exchanging pay for effort) and management-by-exception (intervening only when standards are breached).
- **Transformational Leaders:** Inspire followers to transcend their own personal self-interests for the good of the organization, achieving profound, extraordinary organizational transformation.

| Dimension | Transactional Leadership | Transformational Leadership |
| :--- | :--- | :--- |
| **Focus** | Stability, efficiency, and role clarity | Innovation, vision, and strategic change |
| **Motivational Basis** | Extrinsic exchange (rewards / discipline) | Intrinsic inspiration and shared values |
| **Leader-Follower Relationship** | Contractual economic relationship | Deep psychological trust and commitment |
| **Performance Impact** | Expected standard compliance | Performance beyond normal expectations |

**The Four "Is" of Transformational Leadership:**
1. **Idealized Influence (Charisma):** Providing vision and sense of mission, instilling organizational pride, and acting as an ethical role model who commands profound respect.
2. **Inspirational Motivation:** Communicating high performance expectations, articulating an attractive future vision through vivid symbols, and generating emotional enthusiasm.
3. **Intellectual Stimulation:** Promoting intelligence, rationality, and careful problem solving; encouraging followers to question established assumptions and reframe problems creatively.
4. **Individualized Consideration:** Giving personal attention, treating each employee individually, coaching, mentoring, and tailoring developmental assignments to individual strengths.

## Charismatic Leadership Theory and Ethical Challenges
Charismatic leadership theory, formalized by Robert House and Jay Conger, states that followers attribute heroic or extraordinary leadership abilities when they observe specific behaviors in a leader.

**Key Characteristics of Charismatic Leaders:**
- **Vision and Articulation:** Formulating an idealistic future state that offers a transformative alternative to the status quo.
- **Personal Risk Taking:** Willingness to incur high personal costs, sacrifice wealth, and risk career security to achieve the vision.
- **Sensitivity to Follower Needs:** Perceptive awareness of followers' emotional anxieties and psychological aspirations.
- **Unconventional Behavior:** Engaging in non-conformist actions that challenge standard bureaucratic orthodoxies.

**The Dark Side of Charismatic Leadership:**
While ethical charismatic leaders (such as Nelson Mandela) mobilize collective energy for societal uplift, unethical charismatic leaders exploit charisma for narcissistic self-aggrandizement:
- Creating an echo-chamber cult of personality where dissent is treated as treason.
- Convincing followers to engage in unethical accounting, reckless corporate expansion, or financial fraud.
- Leaving the organization vulnerable to catastrophic collapse upon their departure due to the absence of institutionalized governance.

## Servant Leadership Principles and Practice
Pioneered by Robert Greenleaf in 1970, Servant Leadership inverts the traditional organizational pyramid. It begins with the natural feeling that one wants to serve first, followed by the conscious aspiration to lead.

**Core Principles of Servant Leadership:**
1. **Listening and Empathy:** Seeking first to deeply understand the perspectives and emotional realities of team members.
2. **Healing and Stewardship:** Demonstrating genuine care for the physical, mental, and professional wholeness of employees and safeguarding community resources.
3. **Persuasion over Coercion:** Building consensus and voluntary commitment rather than relying on formal executive decree.
4. **Commitment to the Growth of People:** Investing in employees' personal and professional development beyond immediate economic productivity.
5. **Building Community:** Fostering a genuine sense of belonging and social responsibility within the corporate enterprise.

Research proves that servant leadership significantly enhances employee trust, Organizational Citizenship Behavior (OCB), and long-term organizational sustainability.

## Team Leadership Theories and Collaborative Governance
In modern agile and matrix organizations, traditional command-and-control solo leadership is increasingly replaced by collaborative team leadership models.

**Core Functions of Team Leadership:**
- **Internal Task Functions:** Defining team purpose, structuring team workflow, monitoring progress, and removing technical bottlenecks.
- **Internal Relational Functions:** Building psychological safety, developing team cohesion, managing interpersonal conflict, and establishing collaborative norms.
- **External Environmental Functions:** Networking with corporate sponsors, buffering the team from external political interference, and securing critical operational budgets.

**Shared Leadership (Distributed Leadership):**
Shared leadership occurs when leadership responsibilities are distributed among multiple team members based on functional expertise rather than formal hierarchical titles. During software development in an IT company in Lalitpur, a senior engineer may lead system architecture decisions, a scrum master leads sprint pacing, and a UI/UX designer leads user interface reviews. Shared team leadership produces superior agility and problem-solving velocity in knowledge-intensive industries.

## Beyond the Syllabus
- Authentic Leadership Theory: Leaders who know who they are, know what they believe, and act openly and candidly on their moral convictions.
- Adaptive Leadership (Heifetz): Mobilizing groups to tackle tough challenges and thrive through complex, ambiguous socio-political disruptions.
- The Full Range Leadership Architecture: The comprehensive psychometric continuum spanning Laissez-faire (absence of leadership) to Transformational leadership.
- Cross-Cultural Leadership and the GLOBE Study: How charismatic/value-based leadership is endorsed universally, whereas participative leadership varies significantly across cultures.

## Quick Revision Box
- Fiedler's contingency model matches a leader's fixed LPC style with situational favorableness.
- Low-LPC leaders are task-oriented; High-LPC leaders are relationship-oriented.
- Task-oriented leaders perform best in very favorable (Octants I-III) or very unfavorable (Octant VIII) situations.
- House's Path-Goal theory states that leaders clarify the path to goals and remove operational roadblocks.
- Path-Goal behaviors include Directive, Supportive, Participative, and Achievement-oriented styles.
- Transformational leadership comprises the 4 Is: Idealized influence, Inspirational motivation, Intellectual stimulation, and Individualized consideration.
- Transactional leadership operates through contingent rewards and management-by-exception.
- Charismatic leaders possess vision, take personal risks, and exhibit unconventional behaviors.
- Servant leadership prioritizes serving followers, ethical stewardship, and community empowerment.
- Shared team leadership distributes authority dynamically across team members based on specialized expertise.

## Exam-Style Questions
### Short questions
1. Differentiate between high-LPC and low-LPC leaders in Fred Fiedler's contingency model.
2. State the three situational favorableness dimensions in Fiedler's model.
3. List the four leadership behaviors identified in Robert House's Path-Goal Theory.
4. What are the four "Is" of Transformational Leadership?
5. Differentiate between transactional and transformational leadership.
6. What is servant leadership? State two core principles formulated by Robert Greenleaf.

### 5-mark questions
1. Explain Fred Fiedler's Contingency Model of leadership, detailing why task-oriented leaders excel in extreme situations.
2. Discuss the four leadership styles in Robert House's Path-Goal Theory and specify the conditions under which each should be applied.
3. Describe the four components of Transformational Leadership (the 4 Is) with clear workplace examples.
4. What is charismatic leadership? Analyze the primary risks associated with the "dark side" of charismatic leaders in corporate management.

### 10-mark questions
1. "No single leadership style is optimal for all organizational situations; effective leadership is contingent upon situational variables." Critically evaluate this statement. Compare Fiedler's Contingency Model with House's Path-Goal Theory, highlighting their core assumptions, diagnostic mechanisms, and practical managerial utility.
2. Contrast Transactional Leadership with Transformational Leadership. Analyze how transformational leadership behaviors inspire superior employee commitment and organizational innovation, and evaluate how corporate leaders in Nepal can apply these concepts to steer organizational change.

## Model Answers
**Question: Describe the four components of Transformational Leadership (the 4 Is) with clear workplace examples. (5 marks)**

**Model Answer:**
Bernard Bass conceptualized Transformational Leadership through four interrelated behavioral components known as the "Four Is":

1. **Idealized Influence (Role Modeling):** The leader displays exemplary moral integrity, high ethical standards, and personal sacrifice, instilling pride and respect among followers. Example: A corporate CEO in Kathmandu taking a voluntary pay cut during an economic downturn to protect frontline jobs.
2. **Inspirational Motivation (Visionary Communication):** The leader articulates an appealing, optimistic future vision using vivid symbols and emotional appeals, inspiring followers to achieve ambitious stretch goals. Example: A project manager rallying a software team to build Nepal's first automated payment switch under tight deadlines.
3. **Intellectual Stimulation (Challenging Assumptions):** The leader encourages followers to question long-standing organizational orthodoxies, rethink conventional problems, and experiment without fear of punishment. Example: A marketing director asking junior executives to radically critique the firm's legacy advertising campaigns.
4. **Individualized Consideration (Coaching and Mentoring):** The leader treats each employee as a unique individual, demonstrating personal concern, active listening, and tailoring mentoring assignments to individual developmental needs. Example: A branch manager customizing training programs based on each officer's career ambitions.

**Question: Compare Fiedler's Contingency Model with House's Path-Goal Theory, highlighting their core assumptions, diagnostic mechanisms, and practical managerial utility. (10 marks)**

**Model Answer:**
1. Introduction:
Contingency leadership theories arose from the realization that leadership effectiveness depends on situational contexts. Fred Fiedler's Contingency Model and Robert House's Path-Goal Theory represent the two foundational contingency frameworks in organizational behavior.

2. Comparative Framework:

| Dimension | Fiedler's Contingency Model | House's Path-Goal Theory |
| :--- | :--- | :--- |
| **Philosophical Assumption** | Leadership style is a fixed, enduring personality trait measured by the LPC scale. | Leadership style is flexible; effective leaders can learn and adopt multiple behaviors. |
| **Diagnostic Model** | Measures three situational variables: Leader-Member Relations, Task Structure, Position Power (8 Octants). | Analyzes two contingency sets: Subordinate Characteristics and Environmental Demands. |
| **Prescribed Leadership Styles** | Binary: Task-Oriented (Low LPC) versus Relationship-Oriented (High LPC). | Fourfold: Directive, Supportive, Participative, and Achievement-Oriented. |
| **Mechanism of Effectiveness** | Matching the fixed leader style to situational favorableness. | Leader clarifies the path, removes roadblocks, and links effort to rewarding outcomes. |
| **Managerial Action** | Engineer the job (modify task structure/power) or reassign the leader. | Train the leader to assess situational contingencies and adapt their behavioral style. |

3. Critical Evaluation:
- **Fiedler's Strengths and Limitations:** Fiedler provided the first empirical evidence that effective leadership is situational. However, his assumption that leadership style is completely rigid is widely challenged; measuring leadership via the LPC scale suffers from low construct validity.
- **House's Strengths and Limitations:** House's theory directly integrates the Expectancy Theory of Motivation, providing an intuitive, actionable guide for managers. Leaders can actively coach employees, clarify confusing duties (directive), or offer warmth during stressful audits (supportive). However, its empirical testing is complex due to the vast number of interacting variables.

4. Conclusion:
Both theories provide profound insights for modern executives. While Fiedler cautions organizations to carefully match executive placements with situational demands, House empowers leaders with the behavioral versatility necessary to guide diverse workforces through changing operational challenges.

## Common Mistakes to Avoid
- Believing that a high-LPC leader is superior to a low-LPC leader; Fiedler proved both styles excel in their respective matching situations.
- Confusing Path-Goal Theory with Expectancy Theory; Path-Goal applies expectancy motivation concepts to leadership behavior.
- Assuming transformational leadership completely replaces transactional leadership; effective transformational leaders build on a foundation of sound transactional clarity.
- Viewing charismatic leaders as inherently ethical; charisma can be co-opted for destructive, authoritarian ends.
- Forgetting that servant leadership requires delivering real organizational performance while prioritizing employee and community well-being.`, 'utf8');

console.log('Unit 06 generated.');

// ==========================================
// UNIT 07 SVGs
// ==========================================
writeSvg('unit-07/fig-01-leadership-development-cycle.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Systematic Leadership Development Lifecycle</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">The five-phase organizational process for cultivating leadership pipelines</text>

  <!-- Circular / Sequential Flow Boxes -->
  <!-- Phase 1: Assessment -->
  <rect x="50" y="110" width="120" height="130" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="110" y="140" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Phase 1</text>
  <text x="110" y="165" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Assessment</text>
  <text x="110" y="195" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">360 Feedback,</text>
  <text x="110" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Assessment Centers,</text>
  <text x="110" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Talent Audits</text>

  <!-- Arrow -->
  <line x1="170" y1="175" x2="195" y2="175" stroke="#12264F" stroke-width="3"/>
  <polygon points="195,175 185,170 185,180" fill="#12264F"/>

  <!-- Phase 2: Selection / Recruitment -->
  <rect x="195" y="110" width="120" height="130" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="255" y="140" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#0E9F6E">Phase 2</text>
  <text x="255" y="165" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#0E9F6E">Recruitment</text>
  <text x="255" y="195" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Competency hiring,</text>
  <text x="255" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Values alignment,</text>
  <text x="255" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Succession planning</text>

  <!-- Arrow -->
  <line x1="315" y1="175" x2="340" y2="175" stroke="#0E9F6E" stroke-width="3"/>
  <polygon points="340,175 330,170 330,180" fill="#0E9F6E"/>

  <!-- Phase 3: Formal Training -->
  <rect x="340" y="110" width="120" height="130" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <text x="400" y="140" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#D9780A">Phase 3</text>
  <text x="400" y="165" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#D9780A">Training</text>
  <text x="400" y="195" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Classroom modules,</text>
  <text x="400" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Case simulations,</text>
  <text x="400" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Action learning</text>

  <!-- Arrow -->
  <line x1="460" y1="175" x2="485" y2="175" stroke="#D9780A" stroke-width="3"/>
  <polygon points="485,175 475,170 475,180" fill="#D9780A"/>

  <!-- Phase 4: Coaching & Mentoring -->
  <rect x="485" y="110" width="120" height="130" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="545" y="140" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Phase 4</text>
  <text x="545" y="165" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Coaching</text>
  <text x="545" y="195" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Executive coaches,</text>
  <text x="545" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Senior mentors,</text>
  <text x="545" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Stretch roles</text>

  <!-- Arrow -->
  <line x1="605" y1="175" x2="630" y2="175" stroke="#12264F" stroke-width="3"/>
  <polygon points="630,175 620,170 620,180" fill="#12264F"/>

  <!-- Phase 5: Evaluation & Feedback -->
  <rect x="630" y="110" width="120" height="130" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="690" y="140" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#0E9F6E">Phase 5</text>
  <text x="690" y="165" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#0E9F6E">Appraisal</text>
  <text x="690" y="195" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">ROI metric analysis,</text>
  <text x="690" y="210" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Behavior change,</text>
  <text x="690" y="225" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Continuous growth</text>

  <!-- Feedback Loop Return Arrow -->
  <path d="M 690 240 L 690 280 L 110 280 L 110 245" fill="none" stroke="#12264F" stroke-width="2" stroke-dasharray="6 4"/>
  <polygon points="110,240 105,248 115,248" fill="#12264F"/>
  <text x="400" y="272" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="bold" fill="#12264F">Continuous Feedback &amp; Development Loop</text>

  <!-- Bottom Panel: Experiential 70-20-10 Model -->
  <rect x="50" y="310" width="700" height="110" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
  <text x="400" y="335" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">The Center for Creative Leadership (CCL) 70-20-10 Framework</text>
  <text x="400" y="360" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155"><tspan font-weight="bold" fill="#12264F">70% Experiential:</tspan> Challenging stretch assignments, cross-functional rotations, problem fixing.</text>
  <text x="400" y="385" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155"><tspan font-weight="bold" fill="#D9780A">20% Social Learning:</tspan> Developmental mentoring, peer feedback, executive coaching.</text>
  <text x="400" y="410" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155"><tspan font-weight="bold" fill="#0E9F6E">10% Formal Education:</tspan> Structured executive courses, seminars, leadership workshops.</text>
</svg>`);

writeSvg('unit-07/fig-02-360-degree-feedback.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">360-Degree Multi-Source Feedback Architecture</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">Comprehensive performance data collected across all stakeholder touchpoints</text>

  <!-- Central Hub: The Leader -->
  <circle cx="400" cy="240" r="70" fill="#12264F"/>
  <text x="400" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">TARGET</text>
  <text x="400" y="255" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">LEADER</text>

  <!-- Node 1: Immediate Supervisor (Top) -->
  <rect x="310" y="85" width="180" height="60" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="400" y="110" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Supervisors / Board</text>
  <text x="400" y="130" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Strategic goals, formal results</text>
  <line x1="400" y1="145" x2="400" y2="170" stroke="#12264F" stroke-width="2"/>

  <!-- Node 2: Subordinates / Direct Reports (Bottom) -->
  <rect x="310" y="335" width="180" height="60" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="400" y="360" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#0E9F6E">Subordinates (Reports)</text>
  <text x="400" y="380" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Empathy, fairness, delegation</text>
  <line x1="400" y1="310" x2="400" y2="335" stroke="#0E9F6E" stroke-width="2"/>

  <!-- Node 3: Peers & Colleagues (Left) -->
  <rect x="70" y="210" width="180" height="60" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <text x="160" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#D9780A">Peers &amp; Team Members</text>
  <text x="160" y="255" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Collaboration, trust, sharing</text>
  <line x1="250" y1="240" x2="330" y2="240" stroke="#D9780A" stroke-width="2"/>

  <!-- Node 4: Customers & Clients (Right) -->
  <rect x="550" y="210" width="180" height="60" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="640" y="235" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold" fill="#12264F">Clients &amp; Stakeholders</text>
  <text x="640" y="255" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#4B5563">Responsiveness, service ethics</text>
  <line x1="470" y1="240" x2="550" y2="240" stroke="#12264F" stroke-width="2"/>

  <!-- Self-Evaluation Badge -->
  <rect x="330" y="275" width="140" height="25" rx="4" fill="#ffffff" stroke="#CBD5E1"/>
  <text x="400" y="292" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="bold" fill="#12264F">+ Self-Evaluation</text>
</svg>`);

// ==========================================
// UNIT 07 MAP & MD
// ==========================================
fs.writeFileSync(path.join(baseNotes, 'unit-07.map.json'), JSON.stringify({
  topics: [
    { topic: "leader behaviors (supportive", heading: "Supportive Leader Behaviors" },
    { topic: "directive", heading: "Directive Leader Behaviors" },
    { topic: "participative)", heading: "Participative Leader Behaviors and Delegation" },
    { topic: "coaching", heading: "Executive Coaching and Developmental Feedback" },
    { topic: "mentoring", heading: "Mentoring Programs and Knowledge Transfer" },
    { topic: "recruitment", heading: "Strategic Leadership Recruitment and Talent Selection" },
    { topic: "training", heading: "Leadership Training and Experiential Learning Programs" },
    { topic: "360-degree appraisal", heading: "360-Degree Feedback and Multi-Source Appraisal" }
  ]
}, null, 2));

fs.writeFileSync(path.join(baseNotes, 'unit-07.md'), `## Unit overview
Leadership development is a strategic imperative that ensures an organization sustains a resilient, forward-looking talent pipeline capable of navigating competitive disruptions. Effective organizations do not leave leadership emergence to chance; they intentionally design systems to assess, recruit, train, coach, and appraise leaders. This unit examines the core spectrum of leader behaviors—supportive, directive, and participative—analyzing the precise operational contingencies governing their use. It explores talent acquisition strategies, structured leadership training interventions, and the transformative developmental methodologies of executive coaching and mentoring. Finally, it analyzes the architecture, execution, and psychological safeguards of 360-degree multi-source performance appraisals.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Leadership Development | Structured formal and informal processes designed to expand an individual's capacity to perform in leadership roles. |
| Supportive Leadership | Leader behaviors showing personal warmth, approachable friendliness, emotional respect, and concern for employee well-being. |
| Directive Leadership | Leader behaviors giving explicit operational instructions, setting schedules, and enforcing compliance standards. |
| Participative Leadership | Leader behaviors actively soliciting subordinate input, ideas, and consensus prior to finalizing managerial decisions. |
| Executive Coaching | A confidential, goal-focused developmental partnership between a professional coach and a leader to accelerate behavioral effectiveness. |
| Mentoring | A long-term developmental relationship where an experienced senior professional guides the career growth of a junior protege. |
| 360-Degree Appraisal | A multi-source performance evaluation system gathering performance ratings from supervisors, peers, subordinates, and clients. |
| Assessment Center | A comprehensive behavioral evaluation standardized across structured simulations, role-plays, and psychometric tests. |

## Supportive Leader Behaviors
Supportive leadership is characterized by genuine concern for the psychological and physiological well-being, personal needs, and emotional dignity of subordinates. Leaders who practice supportive behaviors create approachable, psychologically safe work environments.

**Core Manifestations of Supportive Behavior:**
- Treating employees as social equals with genuine personal respect.
- Providing emotional encouragement during high-stress operational crises.
- Actively listening to employee personal concerns without dismissive judgment.
- Creating clean, safe, and comfortable physical working conditions.

Supportive leadership reduces workplace anxiety, minimizes burnout, and fosters organizational commitment. It is especially vital when tasks are physically demanding, repetitive, stressful, or demoralizing, providing psychological buffering that sustains employee motivation.

## Directive Leader Behaviors
Directive leadership involves telling subordinates exactly what is expected of them, establishing explicit performance standards, scheduling work timetables, and demanding strict adherence to rules and standard operating procedures (SOPs).

**Core Manifestations of Directive Behavior:**
- Clarifying specific roles, task assignments, and performance quotas.
- Outlining step-by-step methodologies for complex, unfamiliar procedures.
- Setting unambiguous deadlines and monitoring milestone compliance.
- Maintaining disciplined organizational hierarchy and accountability.

While excessive directive behavior in mature teams leads to micromanagement and stifled autonomy, directive leadership is indispensable in specific contingencies:
1. When tasks are novel, highly ambiguous, or technically complex.
2. When managing inexperienced, newly recruited personnel who lack operational confidence.
3. During emergency crises demanding rapid, coordinated, zero-error execution.

## Participative Leader Behaviors and Delegation
Participative leadership involves consulting with subordinates, actively encouraging their suggestions, and genuinely incorporating their ideas into managerial decisions.

**Benefits of Participative Leadership:**
- **Superior Decision Quality:** Frontline employees often possess detailed technical knowledge of customer complaints and operational inefficiencies that senior executives lack.
- **Enhanced Goal Commitment:** Employees who participate in setting targets exhibit higher intrinsic ownership and accountability during implementation.
- **Talent Development:** Participating in complex decision making develops the analytical maturity of junior staff, preparing them for senior leadership succession.

**Prerequisites for Effective Participation and Delegation:**
Participation is not suitable for every circumstance. It requires:
- Subordinates who possess adequate technical competence and information regarding the issue.
- Sufficient time available for deliberation; participative consultation is ineffective in immediate crises.
- An organizational culture that values employee empowerment over rigid authoritarian hierarchy.

> **Mnemonic:** Remember the primary leader behavioral styles using **SDP**: **S**upportive, **D**irective, and **P**articipative.

## Executive Coaching and Developmental Feedback
Executive coaching is a one-on-one, confidential developmental engagement between a professional coach and an organizational leader. Rather than providing pre-packaged management advice, coaching facilitates deep reflective inquiry, helping leaders identify blind spots and alter counterproductive behavioral habits.

**The GROW Coaching Framework:**
1. **Goal ($G$):** Defining the specific behavioral or operational outcome the leader desires to achieve.
2. **Reality ($R$):** Objectively assessing the leader's current performance, behavioral tendencies, and team feedback.
3. **Options ($O$):** Brainstorming multiple alternative behavioral strategies to bridge the performance gap.
4. **Will / Way Forward ($W$):** Establishing explicit commitments, action timelines, and accountability checkpoints.

> **Example:** In a commercial bank in Kathmandu, an aggressive branch manager with high technical competence was receiving low team morale scores. Through executive coaching, the manager practiced active listening and empathy routines, transforming the branch's annual staff retention rate from 68% to 92%.

## Mentoring Programs and Knowledge Transfer
Mentoring is a sustained relationship in which a seasoned senior organizational figure (the mentor) guides the long-term career growth and professional maturation of a less experienced junior employee (the protégé).

| Dimension | Coaching | Mentoring |
| :--- | :--- | :--- |
| **Primary Focus** | Specific performance goals and behavioral skills | Long-term holistic career development and wisdom |
| **Relationship Nature** | Typically short-to-medium term; formal contract | Long-term personal relationship; developmental bond |
| **Coach/Mentor Role** | Facilitator asking reflective diagnostic questions | Experienced guide offering advice, contacts, and wisdom |
| **Organizational Scope** | Often involves external certified professional coaches | Internal senior executives and industry stalwarts |

**Functions of Mentoring:**
- **Career Functions:** Sponsorship, exposure and visibility to corporate boards, coaching, protection from corporate politics, and challenging assignments.
- **Psychosocial Functions:** Role modeling, emotional counseling, validation, and friendship.

## Strategic Leadership Recruitment and Talent Selection
Building an enduring leadership pipeline begins with rigorous, competency-based recruitment and selection systems. Relying solely on unstructured interviews or social nepotism introduces severe hiring bias.

![Systematic Leadership Development Lifecycle](/notes-media/tu-leadership-and-organizational-behavior/unit-07/fig-01-leadership-development-cycle.svg)

**Key Modern Selection Methodologies:**
1. **Competency-Based Behavioral Interviews:** Using the STAR methodology (Situation, Task, Action, Result) to evaluate past leadership actions, as past behavior remains the single best predictor of future performance.
2. **Assessment Centers:** Multi-day diagnostic simulations where candidates participate in leaderless group discussions, in-basket exercises, strategic role-plays, and analytical presentations evaluated by trained organizational psychologists.
3. **Psychometric and Cognitive Testing:** Evaluating cognitive problem-solving ability, emotional intelligence, and Big Five personality profiles (specifically high Conscientiousness and Emotional Stability).

## Leadership Training and Experiential Learning Programs
Formal leadership training programs provide structured learning environments where leaders acquire contemporary strategic, financial, and interpersonal frameworks.

**The Center for Creative Leadership (CCL) 70-20-10 Model:**
Research proves that adult leadership capabilities develop through a three-part blended architecture:
- **70% On-the-Job Experiential Learning:** Learning from real-world stretch assignments, crisis management, cross-functional job rotations, and high-stakes operational accountability.
- **20% Developmental Relationships:** Learning through developmental interactions with peers, mentors, coaches, and senior role models.
- **10% Formal Education:** Structured classroom courses, university executive programs, and certification workshops.

## 360-Degree Feedback and Multi-Source Appraisal
The 360-degree appraisal is a comprehensive evaluation methodology that collects performance feedback across all major organizational touchpoints: supervisors, peers, direct reports, customers, and self-evaluation.

![360-Degree Multi-Source Feedback Architecture](/notes-media/tu-leadership-and-organizational-behavior/unit-07/fig-02-360-degree-feedback.svg)

**Advantages of 360-Degree Feedback:**
- Eliminates Single-Rater Bias: Prevents a single supervisor's personal prejudices from dictating a leader's career evaluation.
- Uncovers Hidden Blind Spots: Compares the leader's self-perception with the collective perceptions of subordinates and peers, revealing discrepancies.
- Fosters Collaborative Culture: Encourages leaders to value horizontal peer cooperation and treat subordinates with dignity rather than merely managing upward.

**Guidelines for Successful 360-Degree Implementation:**
1. **Ensure Strict Anonymity:** Subordinate ratings must be aggregated anonymously to prevent fear of managerial retaliation.
2. **Focus Primarily on Development:** 360-degree appraisals are most effective when utilized for developmental coaching rather than directly linking ratings to bonus cuts or terminations.
3. **Provide Professional Debriefing:** A trained HR facilitator or coach must help the leader interpret conflicting feedback constructively without defensive denial.

## Beyond the Syllabus
- Leadership Pipeline Model (Charan, Drotter, Noel): The six developmental passages managers must navigate, transitioning from managing self, to managing others, to managing managers, up to enterprise leadership.
- Succession Planning Software: Cloud-based AI talent platforms mapping bench strength and flight risks in real-time.
- Reverse Mentoring: Junior tech-savvy employees mentoring senior executives on artificial intelligence, social media trends, and Gen-Z workplace expectations.
- Neurofeedback in Executive Resilience: Using wearable brainwave monitors to train corporate executives in rapid autonomic nervous system recovery under high crisis stress.

## Quick Revision Box
- Supportive leadership demonstrates genuine warmth and concern for employee well-being and dignity.
- Directive leadership gives explicit instructions, enforces standards, and is vital in ambiguous crises.
- Participative leadership consults subordinates, enhancing decision quality and team ownership.
- Executive coaching is a confidential partnership focused on goal attainment using the GROW framework.
- Mentoring is a long-term developmental relationship providing career sponsorship and psychosocial support.
- Leadership recruitment utilizes behavioral STAR interviews, psychometric testing, and assessment centers.
- The 70-20-10 development model balances 70% experiential assignments, 20% relationships, and 10% formal courses.
- 360-degree appraisals collect multi-source data from supervisors, peers, direct reports, and clients.
- 360-degree feedback succeeds only when subordinate anonymity is protected and debriefing is developmental.
- Leadership development is a continuous strategic cycle of assessment, recruitment, training, coaching, and appraisal.

## Exam-Style Questions
### Short questions
1. Define supportive leadership and state when it is most effective.
2. Differentiate between directive and participative leadership behaviors.
3. What is the GROW model in executive coaching? State its four components.
4. Distinguish between coaching and mentoring across duration and scope.
5. What is an assessment center in leadership recruitment?
6. Identify the primary stakeholder groups that provide feedback in a 360-degree appraisal.

### 5-mark questions
1. Explain the operational conditions under which directive leadership is necessary and when it becomes counterproductive micromanagement.
2. Compare the career functions and psychosocial functions of organizational mentoring.
3. Explain the Center for Creative Leadership's 70-20-10 leadership development framework.
4. Discuss the benefits and potential pitfalls of implementing a 360-degree performance appraisal system.

### 10-mark questions
1. "Leadership development requires a deliberate alignment of behavioral styles, experiential learning, and multi-source feedback." Critically evaluate this statement. Analyze the behavioral spectrum of supportive, directive, and participative leadership, and formulate a comprehensive leadership development program for a fast-growing financial institution in Nepal.
2. Define 360-degree feedback appraisal. Examine its architectural structure, discuss why organizations adopt multi-source feedback over traditional supervisor-only evaluations, and establish essential organizational safeguards required to ensure its successful implementation.

## Model Answers
**Question: Explain the Center for Creative Leadership's 70-20-10 leadership development framework. (5 marks)**

**Model Answer:**
The Center for Creative Leadership (CCL) formulated the 70-20-10 framework based on empirical research investigating how successful corporate executives acquire their capabilities.

1. **70% Experiential Learning (On-the-Job Challenges):** The overwhelming majority of adult learning occurs through direct, challenging work assignments. This includes handling turnarounds, launching new branch locations, leading cross-functional task forces, and managing difficult staff. Real responsibility and accountability force leaders to adapt under pressure.
2. **20% Social Learning (Developmental Relationships):** Twenty percent of development occurs through observing and interacting with others. This includes developmental mentoring from senior leaders, executive coaching to address personal blind spots, peer problem-solving networks, and direct performance feedback.
3. **10% Formal Education (Coursework and Workshops):** Only ten percent of leadership capability originates in formal classrooms. Formal courses, business school executive seminars, and case simulations provide foundational frameworks, theoretical concepts, and shared business vocabulary that structure experiential insights.
- **Core Lesson:** Organizations waste training budgets when they rely exclusively on classroom lectures while ignoring experiential job rotation, coaching, and mentoring.

**Question: Define 360-degree feedback appraisal. Examine its architectural structure, discuss why organizations adopt multi-source feedback over traditional supervisor-only evaluations, and establish essential organizational safeguards. (10 marks)**

**Model Answer:**
1. Definition:
A 360-degree feedback appraisal is a multi-source performance evaluation system that gathers structured assessments regarding a leader's competencies from everyone around them in the organizational orbit: supervisors, direct reports, peers, external clients, alongside a rigorous self-evaluation.

2. Architectural Structure:
- **Supervisors (Top-Down):** Evaluate strategic alignment, milestone delivery, and fiscal governance.
- **Direct Reports (Bottom-Up):** Evaluate emotional intelligence, communication clarity, fair delegation, and psychological safety.
- **Peers (Horizontal):** Evaluate cross-departmental collaboration, trust, resource sharing, and political friction.
- **Clients / External Stakeholders:** Evaluate service responsiveness, professionalism, and ethical reputation.
- **Self-Evaluation:** The leader rates their own performance using the identical instrument, allowing HR to identify perception gaps.

3. Why Organizations Adopt 360-Degree Feedback over Traditional Evaluations:
- Traditional single-supervisor appraisals are highly vulnerable to perceptual biases such as the halo effect, recency bias, and favoritism. A leader who excels at "managing upward" can deceive a senior executive while mistreating frontline subordinates.
- Multi-source feedback provides a balanced, holistic, and democratic assessment. Subordinates know best how a leader motivates daily, while peers know best how collaboratively the leader shares inter-departmental resources.

4. Essential Organizational Safeguards for Successful Implementation:
- **Strict Anonymity:** Ratings from subordinates and peers must be combined into anonymous aggregate averages (typically requiring a minimum of 3-5 raters per category) to prevent fear of managerial retribution.
- **Developmental Focus:** 360-degree feedback is most constructive when used for talent development, coaching, and leadership planning, rather than directly calculating salary raises or firings, which incentivizes rater collusion.
- **Professional Facilitation and Action Planning:** Receiving critical feedback can trigger defensiveness. A qualified coach or HR specialist must debrief the leader, celebrate strengths, constructively analyze blind spots, and formulate a concrete Personal Development Plan (PDP).

## Common Mistakes to Avoid
- Assuming 360-degree appraisal should be used to determine salary increments and bonus cuts; this creates rater collusion and fear.
- Confusing coaching with mentoring; coaching is focused on specific performance behaviors, while mentoring is a broad career partnership.
- Viewing directive leadership as always bad; in crises or with untrained novices, directive leadership is essential.
- Spending 90% of training budgets on classroom lectures, ignoring the 70% experiential core of the 70-20-10 model.
- Implementing 360-degree appraisals without guaranteeing strict anonymity for subordinate raters.`, 'utf8');

console.log('Unit 07 generated.');
