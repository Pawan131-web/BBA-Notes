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
// UNIT 01 SVGs
// ==========================================
writeSvg('unit-01/fig-01-ob-levels-analysis.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Three Levels of Organizational Behavior Analysis</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">The integrative OB framework linking Individual, Group, and Organizational System levels</text>

  <!-- Level 3: Organizational System (Top) -->
  <rect x="150" y="90" width="500" height="90" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="400" y="120" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#12264F">3. Organizational System Level</text>
  <text x="400" y="142" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#334155">Organizational Culture, Structure, Human Resource Policies, Change Management</text>
  <text x="400" y="162" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#64748B">Macro perspective: Shaping institutional context and environmental adaptation</text>

  <!-- Down/Up Arrows -->
  <line x1="400" y1="180" x2="400" y2="205" stroke="#12264F" stroke-width="3"/>
  <polygon points="400,210 395,200 405,200" fill="#12264F"/>

  <!-- Level 2: Group Level (Middle) -->
  <rect x="150" y="210" width="500" height="90" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="400" y="240" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#0E9F6E">2. Group / Team Level</text>
  <text x="400" y="262" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#065F46">Group Dynamics, Communication Networks, Leadership, Conflict, Negotiation, Power</text>
  <text x="400" y="282" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#64748B">Meso perspective: Interpersonal interaction and team synergy</text>

  <!-- Down/Up Arrows -->
  <line x1="400" y1="300" x2="400" y2="325" stroke="#0E9F6E" stroke-width="3"/>
  <polygon points="400,330 395,320 405,320" fill="#0E9F6E"/>

  <!-- Level 1: Individual Level (Bottom) -->
  <rect x="150" y="330" width="500" height="90" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <text x="400" y="360" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#D9780A">1. Individual Level (Building Block)</text>
  <text x="400" y="382" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#92400E">Perception, Personality, Attitudes, Values, Motivation, Learning, Emotions</text>
  <text x="400" y="402" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#64748B">Micro perspective: The fundamental human foundation of all organizational action</text>
</svg>`);

writeSvg('unit-01/fig-02-contributing-disciplines.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <rect width="800" height="450" fill="#ffffff"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#12264F">Contributing Behavioral Disciplines to OB</text>
  <text x="400" y="58" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#4B5563">Multidisciplinary roots informing individual, group, and organizational analysis</text>

  <!-- Central Hub: Organizational Behavior -->
  <circle cx="400" cy="245" r="75" fill="#12264F"/>
  <text x="400" y="240" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">Organizational</text>
  <text x="400" y="260" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#ffffff">Behavior</text>

  <!-- Discipline 1: Psychology (Top Left) -->
  <rect x="70" y="100" width="220" height="90" rx="8" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="180" y="125" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#0E9F6E">Psychology</text>
  <text x="180" y="145" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#065F46">Focus: Individual</text>
  <text x="180" y="165" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Learning, Motivation, Perception, Stress</text>
  <line x1="280" y1="180" x2="340" y2="215" stroke="#0E9F6E" stroke-width="2"/>

  <!-- Discipline 2: Sociology (Top Right) -->
  <rect x="510" y="100" width="220" height="90" rx="8" fill="#EEF2F6" stroke="#12264F" stroke-width="2"/>
  <text x="620" y="125" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#12264F">Sociology</text>
  <text x="620" y="145" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#1E293B">Focus: Group &amp; System</text>
  <text x="620" y="165" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Group dynamics, Formal structure, Power</text>
  <line x1="520" y1="180" x2="460" y2="215" stroke="#12264F" stroke-width="2"/>

  <!-- Discipline 3: Social Psychology (Bottom Left) -->
  <rect x="70" y="300" width="220" height="90" rx="8" fill="#FEF3C7" stroke="#D9780A" stroke-width="2"/>
  <text x="180" y="325" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#D9780A">Social Psychology</text>
  <text x="180" y="345" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#92400E">Focus: Group &amp; Interaction</text>
  <text x="180" y="365" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Behavior change, Communication, Trust</text>
  <line x1="280" y1="310" x2="340" y2="275" stroke="#D9780A" stroke-width="2"/>

  <!-- Discipline 4: Anthropology (Bottom Right) -->
  <rect x="510" y="300" width="220" height="90" rx="8" fill="#F3E8FF" stroke="#7E22CE" stroke-width="2"/>
  <text x="620" y="325" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold" fill="#7E22CE">Anthropology</text>
  <text x="620" y="345" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#581C87">Focus: System &amp; Culture</text>
  <text x="620" y="365" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155">Comparative values, Cultural norms</text>
  <line x1="520" y1="310" x2="460" y2="275" stroke="#7E22CE" stroke-width="2"/>
</svg>`);

// ==========================================
// UNIT 01 MAP & MD
// ==========================================
fs.writeFileSync(path.join(baseNotes, 'unit-01.map.json'), JSON.stringify({
  topics: [
    { topic: "concept of organizational behavior", heading: "Concept of Organizational Behavior" },
    { topic: "levels of OB analysis", heading: "Levels of Organizational Behavior Analysis" },
    { topic: "contributing disciplines", heading: "Contributing Disciplines to Organizational Behavior" },
    { topic: "beliefs", heading: "Beliefs and Cognitive Frameworks" },
    { topic: "attitudes", heading: "Attitudes and Job-Related Behavior" },
    { topic: "values", heading: "Values and Cultural Value Frameworks" },
    { topic: "motives", heading: "Motives and Human Needs" },
    { topic: "emotions", heading: "Emotions and Emotional Intelligence in Organizations" }
  ]
}, null, 2));

fs.writeFileSync(path.join(baseNotes, 'unit-01.md'), `## Unit overview
Organizational Behavior (OB) is an applied behavioral science dedicated to understanding, explaining, predicting, and influencing human behavior in organizational contexts. In dynamic business environments like Nepal, organizational performance relies not merely on financial capital and technical systems, but centrally on the motivation, collaboration, and psychological alignment of people. This unit introduces the core concepts and multidisciplinary foundations of OB, exploring the three interconnected levels of analysis: individual, group, and organizational system. It examines fundamental psychological building blocks including beliefs, attitudes, values, motives, and emotions that govern employee decisions, workplace morale, and productivity.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Organizational Behavior | The systematic study of human actions, attitudes, and group dynamics within formal organizational structures. |
| Cognitive Component | The opinion, knowledge, or belief segment of an attitude reflecting conscious evaluation. |
| Affective Component | The emotional or feeling segment of an attitude that triggers positive or negative attraction. |
| Behavioral Component | An intention to act or behave in a specific manner toward someone or something. |
| Terminal Values | Desirable end-states of existence and life goals that an individual desires to achieve. |
| Instrumental Values | Preferable modes of conduct or means of achieving one's terminal life values. |
| Emotional Intelligence | The capability to recognize, understand, manage, and harness emotions in oneself and in interpersonal relationships. |
| Cognitive Dissonance | An uncomfortable state of psychological tension resulting from holding incompatible beliefs or attitudes. |

## Concept of Organizational Behavior
Organizational Behavior (OB) is a field of scientific study that investigates the impact that individuals, groups, and organizational structure have on behavior within organizations, for the primary purpose of applying such knowledge toward improving organizational effectiveness.

OB systematically replaces intuitive guesswork with evidence-based management (EBM). While popular intuition often assumes common-sense truths about human nature, scientific OB demonstrates that human behavior is generally predictable when fundamental underlying variables are properly diagnosed.

The primary goals of OB are fourfold:
1. **Describing:** Systematically charting how people behave under diverse organizational conditions.
2. **Understanding:** Explaining the underlying psychological and structural reasons why people behave in particular ways.
3. **Predicting:** Forecasting future employee behavior, turnover risks, and productivity trends.
4. **Controlling / Influencing:** Developing interventions, reward systems, and leadership approaches to guide employee efforts toward organizational goals.

> **Key point:** OB is both an applied science and an interdisciplinary field that seeks practical solutions to enhance human satisfaction and organizational productivity.

## Levels of Organizational Behavior Analysis
Organizational behavior is structured around an integrative framework operating across three distinct yet deeply interdependent levels of analysis.

![Three Levels of Organizational Behavior Analysis](/notes-media/tu-leadership-and-organizational-behavior/unit-01/fig-01-ob-levels-analysis.svg)

1. **Individual Level (Micro Level):**
   The individual represents the basic building block of any organization. Analysis focuses on individual characteristics that employees bring into the workplace, including perception, personality traits, values, learning styles, attitudes, emotions, and personal motivation.

2. **Group Level (Meso Level):**
   When individuals interact, group dynamics emerge that cannot be explained solely by individual psychology. This level examines group formation, norms, team roles, communication networks, leadership styles, power, politics, conflict, and negotiation.

3. **Organizational System Level (Macro Level):**
   The macro level examines the total organizational environment. It analyzes organizational culture, formal organizational design, job design, human resource policies, corporate ethics, and change management strategies.

> **Mnemonic:** Remember the three levels of OB analysis using **IGO**: **I**ndividual, **G**roup, and **O**rganizational system.

## Contributing Disciplines to Organizational Behavior
Because human behavior is complex and multifaceted, OB draws theoretical concepts, empirical methodologies, and diagnostic models from multiple behavioral sciences.

![Contributing Behavioral Disciplines to OB](/notes-media/tu-leadership-and-organizational-behavior/unit-01/fig-02-contributing-disciplines.svg)

| Discipline | Core Scientific Focus | Primary Contributions to OB |
| :--- | :--- | :--- |
| Psychology | Science of individual mind and human behavior | Learning, motivation, personality, perception, training, job satisfaction, stress. |
| Sociology | Science of social systems and collective behavior | Group dynamics, organizational culture, formal structure, communication, bureaucracy. |
| Social Psychology | Integration of psychology and sociology | Attitude change, trust building, team decision making, conflict resolution. |
| Anthropology | Study of human societies and cultural evolution | Comparative values, organizational culture, cross-cultural management, customs. |
| Political Science | Study of power allocation and governance | Organizational politics, power acquisition, coalition formation, conflict allocation. |

## Beliefs and Cognitive Frameworks
Beliefs represent the descriptive cognitive ideas and convictions that an individual holds about reality, truth, and the nature of the world. In organizational contexts, beliefs function as mental models that shape how employees interpret managerial directives, business goals, and operational changes.

Beliefs develop through personal experiences, parental conditioning, cultural heritage, and social education. In Nepali enterprises, employees often maintain strong cultural beliefs regarding authority, hierarchy, and collective loyalty. When management introduces automated workflows or performance appraisal systems, employee acceptance is heavily moderated by their preexisting beliefs regarding job security and managerial trustworthiness.

When an employee experiences contradictory beliefs or an inconsistency between beliefs and actions, psychological tension known as **cognitive dissonance** occurs. According to Leon Festinger, individuals are motivated to eliminate dissonance by either modifying their beliefs, changing their behavior, or acquiring justifying rationalizations.

## Attitudes and Job-Related Behavior
An attitude is an evaluative statement—either favorable or unfavorable—concerning objects, people, or events. It reflects how one feels about something ("I enjoy collaborative team projects").

**The ABC Tripartite Model of Attitudes:**
1. **Affective Component:** The emotional or feeling segment of an attitude (e.g., "I feel energized and valued by my supervisor").
2. **Behavioral Component:** An intention to behave in a certain way toward someone or something (e.g., "I plan to arrive early to support tomorrow's client presentation").
3. **Cognitive Component:** The opinion, belief, or factual judgment segment (e.g., "My company provides fair compensation and promotion opportunities").

> **Example:** In a commercial bank in Kathmandu, an operations officer evaluates the bank's digital transition:
> - Cognitive: "Automated core banking reduces manual posting errors."
> - Affective: "I feel proud to work in a technologically modern institution."
> - Behavioral: "I will actively assist colleagues during the weekend software rollout."

**Major Job-Related Attitudes:**
- **Job Satisfaction:** A positive emotional state resulting from the appraisal of one's job experiences.
- **Job Involvement:** The degree to which an employee psychologically identifies with their work and actively participates.
- **Organizational Commitment:** The degree to which an employee identifies with the organization and desires to maintain membership (affective, continuance, and normative commitment).

## Values and Cultural Value Frameworks
Values represent basic convictions that a specific mode of conduct or end-state of existence is personally or socially preferable to an opposite mode of conduct. Values are enduring and stable, forming the foundation for understanding employee attitudes and motivation.

**Rokeach Value Survey (RVS):**
Milton Rokeach classified human values into two primary categories:
1. **Terminal Values:** Desirable end-states of existence (life goals an individual wishes to achieve during a lifetime), such as family security, self-respect, freedom, and a sense of accomplishment.
2. **Instrumental Values:** Preferable modes of behavior or means of achieving terminal values, such as honesty, hard work, responsibility, ambition, and politeness.

| Terminal Values (End Goals) | Instrumental Values (Means of Action) |
| :--- | :--- |
| A comfortable life | Ambitious (hard-working, aspiring) |
| Family security | Honest (sincere, truthful) |
| Freedom and independence | Capable (competent, effective) |
| Sense of accomplishment | Responsible (dependable, reliable) |
| Social recognition and respect | Courageous (standing up for beliefs) |

**Hofstede's Cultural Dimensions Framework:**
Geert Hofstede established that workplace values differ significantly across national cultures along five primary dimensions:
1. **Power Distance:** Degree to which members expect and accept unequal power distribution (Nepal typically exhibits high power distance, where hierarchy and senior authority are respected).
2. **Individualism vs. Collectivism:** Focus on personal achievement versus in-group loyalty (Nepali society is strongly collectivist, emphasizing family, team harmony, and community relationships).
3. **Masculinity vs. Femininity:** Value placed on competitiveness and material success versus care, quality of life, and relationships.
4. **Uncertainty Avoidance:** The extent to which people feel threatened by ambiguity and implement formal rules.
5. **Long-Term vs. Short-Term Orientation:** Focus on future thrift and perseverance versus tradition and immediate results.

## Motives and Human Needs
Motives are internal energetic forces, impulses, and needs that arouse, direct, and sustain goal-oriented human behavior. While needs represent internal biological or psychological deficiencies, motives represent the conscious drive to satisfy those deficiencies through purposeful action.

The motivation cycle operates through four continuous stages:
1. **Need Deficiency:** An employee senses a physical or psychological gap (e.g., need for recognition or career advancement).
2. **Drive / Motive:** The tension created by the need directs cognitive focus and physical energy.
3. **Goal-Directed Behavior:** The individual exerts effort in job activities, such as working overtime or proposing innovative solutions.
4. **Need Satisfaction and Equilibrium:** Attaining the goal restores psychological balance until a new need arises.

In Nepali organizations, managerial understanding of motives allows leaders to design customized incentive programs. Junior executives may be motivated by career development and salary increments, while senior professionals may be driven by autonomy, status, and community impact.

## Emotions and Emotional Intelligence in Organizations
In early management theory, the workplace was viewed as a rational environment where human emotions were considered disruptive. Modern OB recognizes that emotions and moods profoundly impact cognitive processing, creativity, negotiation, customer service, and decision-making.

**Emotions versus Moods:**
- **Emotions:** Intense, short-lived feelings directed at a specific person or trigger event (e.g., anger toward an unfair decision, joy upon securing a project contract).
- **Moods:** Less intense, longer-lasting generalized feeling states without a clear identifiable trigger (e.g., feeling mildly cheerful or irritable throughout the workday).

**Emotional Labor:**
Emotional labor occurs when an employee is required to display organizationally desired emotions during interpersonal transactions. For instance, customer service representatives in airlines and hotels in Pokhara practice emotional labor by maintaining a welcoming smile regardless of personal distress. This can lead to **surface acting** (feigning feelings) or **deep acting** (attempting to genuinely modify internal feelings), with surface acting leading to emotional exhaustion and burnout.

**Emotional Intelligence (EI / EQ):**
Popularized by Daniel Goleman, Emotional Intelligence comprises five core competencies:
1. **Self-Awareness:** Recognizing one's own emotional states, strengths, and behavioral triggers.
2. **Self-Regulation:** Controlling disruptive emotional impulses and adapting constructively to change.
3. **Motivation:** A passion to pursue goals with energy and persistence beyond money or status.
4. **Empathy:** Understanding the emotional makeup of other people and treating them according to their feelings.
5. **Social Skills:** Proficiency in managing interpersonal relationships, building networks, and resolving conflict.

## Beyond the Syllabus
- Neuroscience in Organizational Behavior (Organizational Cognitive Neuroscience): Using brain imaging techniques to study managerial decision-making, trust, and risk appraisal.
- Positive Organizational Scholarship (POS): Focusing on how organizations develop human strength, resilience, and vitality rather than merely fixing dysfunctions.
- Generational Differences in Workplace Values: Managing differing expectations between Baby Boomers, Generation X, Millennials, and Generation Z in contemporary workplaces.
- Toxic Workplace Emotions: The emergence of emotional contagion and bullying in remote or hybrid enterprise settings.

## Quick Revision Box
- Organizational Behavior is the systematic study of human behavior at individual, group, and organizational levels.
- OB replaces intuitive management assumptions with empirical evidence-based management (EBM).
- Psychology informs individual behavior; Sociology and Anthropology inform group and cultural dynamics.
- Attitudes consist of three components: Affective (feeling), Behavioral (action), and Cognitive (belief).
- Cognitive dissonance is the psychological discomfort experienced when attitudes and actions clash.
- Terminal values describe ultimate life goals; instrumental values describe the behavioral means to achieve them.
- Hofstede identified cultural dimensions: Power Distance, Individualism, Masculinity, and Uncertainty Avoidance.
- Emotional Intelligence (EI) comprises self-awareness, self-regulation, motivation, empathy, and social skills.
- Emotional labor requires employees to display organizationally mandated emotions during work interactions.

## Exam-Style Questions
### Short questions
1. Define Organizational Behavior and explain why it is described as an applied interdisciplinary science.
2. Differentiate between terminal values and instrumental values with two examples of each.
3. Explain the tripartite ABC model of attitudes with a clear workplace example.
4. What is cognitive dissonance? State how individuals resolve cognitive dissonance according to Festinger.
5. Distinguish between emotions and moods in organizational contexts.
6. List the five dimensions of Emotional Intelligence identified by Daniel Goleman.

### 5-mark questions
1. Describe the three levels of analysis in Organizational Behavior and explain how they interact to influence firm performance.
2. Explain Hofstede's cultural dimensions framework, focusing on how power distance and collectivism manifest in Nepali enterprises.
3. Discuss the concept of emotional labor. How do surface acting and deep acting affect employee well-being?
4. Explain the major behavioral science disciplines that contribute to the field of Organizational Behavior.

### 10-mark questions
1. "Managing human behavior requires looking beyond technical systems to individual attitudes, values, and emotional competencies." Critically analyze this statement. Discuss how managers can apply the knowledge of attitudes and Emotional Intelligence to build high-performing teams.
2. Explain the concept and objectives of Organizational Behavior. Analyze why an understanding of individual differences in beliefs, values, and motives is essential for organizational leadership in contemporary Nepal.

## Model Answers
**Question: Describe the three levels of analysis in Organizational Behavior and explain how they interact to influence firm performance. (5 marks)**

**Model Answer:**
Organizational Behavior analyzes workplace dynamics across three distinct yet interconnected levels:

1. **Individual Level (Micro):** The individual is the foundational building block. Here, OB investigates cognitive and emotional variables such as personality, perception, learning, values, attitudes, and motivation. For example, a loan officer's personal integrity and analytical skill directly determine initial credit appraisal quality.
2. **Group Level (Meso):** When individuals work together, collective dynamics emerge that cannot be explained solely by individual traits. This level examines group norms, team cohesion, communication, leadership, and conflict resolution. A cohesive branch team with shared norms produces higher service efficiency than isolated workers.
3. **Organizational System Level (Macro):** This level examines the broader structural context, including corporate culture, formal organizational design, HR compensation policies, and technology architecture. A supportive, innovative organizational culture encourages risk-taking and cross-departmental collaboration.

**Interaction and Impact:**
These levels operate as a nested system. Macro organizational culture shapes group norms, which in turn guide individual behavior. Conversely, individual creativity and motivation feed into team performance, driving overall organizational competitive advantage.

**Question: Explain Hofstede's cultural dimensions framework, focusing on how power distance and collectivism manifest in Nepali enterprises. (10 marks)**

**Model Answer:**
1. Introduction to Hofstede's Cultural Framework:
Geert Hofstede conducted pioneering cross-cultural research establishing that workplace values are deeply anchored in national cultures. He identified five core cultural dimensions: Power Distance, Individualism vs. Collectivism, Masculinity vs. Femininity, Uncertainty Avoidance, and Long-Term Orientation. Understanding these dimensions prevents managerial ethnocentrism and facilitates effective leadership.

2. Power Distance in Nepali Enterprises:
Power distance measures the degree to which less powerful members of organizations expect and accept that power is distributed unequally.
- Manifestation in Nepal: Nepali society generally exhibits high power distance rooted in historical administrative and social hierarchies.
- In business organizations, authority is centralized in top executives and family business patriarchs. Subordinates rarely challenge managerial decisions publicly and expect clear, paternalistic instructions.
- Communication flows predominantly downward. Junior employees show deep deference to formal titles and seniority.
- Managerial Implication: While high power distance promotes obedience and rapid execution of executive mandates, it can suppress grassroots innovation, upward whistleblowing, and participatory feedback.

3. Collectivism in Nepali Enterprises:
The individualism-collectivism dimension examines whether people define themselves primarily as independent individuals or as interdependent members of cohesive in-groups.
- Manifestation in Nepal: Nepal is predominantly a collectivist society where relationships, kinship networks, and group harmony take precedence over individual autonomy.
- In the workplace, loyalty to colleagues, departmental teams, and social networks is paramount. Nepotism and in-group hiring often stem from a collectivist instinct to trust known social circles.
- Conflict is typically managed through indirect confrontation to preserve interpersonal harmony and "save face."
- Managerial Implication: Team-based recognition, shared goals, and collaborative work structures resonate far more effectively with Nepali employees than isolated, competitive individual performance bonuses.

4. Conclusion:
Leaders operating in Nepal must tailor their management practices to these cultural realities. By blending respectful hierarchical guidance (accommodating power distance) with strong relational and team support (harnessing collectivism), managers can foster motivated, culturally aligned, and productive workforces.

## Common Mistakes to Avoid
- Assuming Organizational Behavior is purely common sense; OB relies on rigorous scientific research and empirical evidence.
- Treating individual, group, and organizational levels as isolated silos rather than an integrated, mutually dependent system.
- Confusing terminal values (end-state goals) with instrumental values (modes of conduct).
- Using the terms "emotions" and "moods" interchangeably; emotions have specific identifiable triggers, whereas moods are general and diffuse.
- Forgetting that high power distance in cultural frameworks reflects employee acceptance of authority rather than just managerial coercion.
- Overlooking the negative psychological impact of emotional labor and surface acting on employee burnout.`, 'utf8');

console.log('Unit 01 generated.');
