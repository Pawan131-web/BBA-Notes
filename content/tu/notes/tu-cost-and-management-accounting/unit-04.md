## Unit overview
Direct labor represents the human productive element transforming raw materials into finished consumer goods. Controlling labor costs, eliminating worker idle time, and designing incentive compensation structures are paramount for optimizing manufacturing productivity. This unit examines the administrative architecture of labor cost control through timekeeping, time booking, and idle time analysis. It contrasts traditional time wage structures with piece rate payment mechanisms. Furthermore, it details individual incentive bonus plans—focusing extensively on the Halsey and Rowan premium bonus schemes, Taylor's differential piece rate, and the Gantt task and bonus framework—and evaluates collective group incentive models designed to foster shop-floor teamwork.

## Key terms
| Term | Meaning |
| :--- | :--- |
| Direct Labour | Wages paid to production workers directly engaged in transforming raw materials into finished goods. |
| Time Keeping | The recording of worker arrival, departure, and total attendance hours at factory gates. |
| Time Booking | Recording the exact distribution of worker time across specific jobs, work orders, or idle periods. |
| Idle Time | The duration of paid working hours during which employees are idle and no productive work is performed. |
| Time Wage System | A remuneration method where workers are paid strictly based on elapsed time spent at work ($T \times R$). |
| Piece Wage System | A remuneration method where workers are paid strictly based on the physical quantity of output produced. |
| Halsey Premium Plan | An incentive system paying assured time wages plus a 50% bonus on the monetary value of time saved. |
| Rowan Premium Plan | An incentive plan paying assured time wages plus a bonus proportional to the time saved ratio ($[S-T]/S$). |

## Labour Cost Control and Time Keeping/Booking
Controlling labor expenditure involves tracking employee attendance, allocating payroll costs to jobs, and eliminating operational downtime:

![Wage Payment Systems Framework](/notes-media/tu-cost-and-management-accounting/unit-04/fig-01-wage-payment-systems.svg)

1. **Time Keeping:**
   - Records employee arrival and departure at factory gates to establish total attendance time for payroll preparation.
   - Traditional methods: Manual attendance registers or check tokens. Modern systems: Electronic biometric fingerprint scanners and RFID badge cards.
2. **Time Booking:**
   - Tracks the exact time workers spend on specific jobs, processes, or operations inside the workshop.
   - Maintained using Job Cards or Daily Time Sheets, enabling cost accountants to allocate direct labor costs to specific work orders.
3. **Idle Time Analysis:**
   - Measures the gap between gate attendance time and productive job booking time:
     $$\text{Idle Time} = \text{Total Gate Attendance Time} - \text{Total Time Booked on Jobs}$$
   - *Normal Idle Time:* Unavoidable rest breaks, tea intervals, and movement between machines; treated as an indirect factory overhead cost.
   - *Abnormal Idle Time:* Controllable disruptions (machinery breakdowns, power outages, raw material stockouts, union strikes); charged directly to the Costing Profit and Loss Account as an operational loss.

> **Remember:** Normal idle time inflates product cost via overhead rates; abnormal idle time is never charged to products and must be written off against corporate profits.

## Time-Based Wage Payment Systems
Under the **Time Wage System**, employee earnings depend entirely on the amount of time worked, regardless of output volume produced.

The total earnings formula is:

$$\text{Total Earnings} = T \times R$$

Where:
- $T$ = Actual time worked (hours, days, or months)
- $R$ = Agreed wage rate per unit of time

| Advantages of Time Wages | Disadvantages of Time Wages |
| :--- | :--- |
| • Assured income security for workers | • No financial incentive for superior speed or efficiency |
| • Simple to calculate and understand | • Efficient and lazy workers receive the identical hourly wage |
| • High craftsmanship and product quality (no rushing) | • Unit labor cost fluctuates unpredictably with worker pace |
| • Less equipment wear and lower accident rates | • Requires expensive and constant supervisory monitoring |

## Piece Rate Wage Payment Systems: Straight and Differential
Under the **Piece Wage System**, worker remuneration is tied directly to physical units of output produced, irrespective of the time taken.

The total earnings formula under Straight Piece Rate is:

$$\text{Total Earnings} = N \times R_p$$

Where:
- $N$ = Number of good units produced
- $R_p$ = Stated piece rate per unit ($R_p = \text{Standard Hourly Rate} / \text{Standard Units per Hour}$)

**Advantages:**
- Strong incentive for workers to maximize output and speed.
- Direct labor cost per unit remains completely fixed and predictable.
- Reduces supervisory costs since workers are self-motivated.

**Disadvantages:**
- Workers tend to sacrifice quality for speed, leading to high rejection and scrap rates.
- Workers face financial insecurity during illness, machine downtime, or power cuts.

## Halsey Premium Bonus Plan
Developed by F.A. Halsey, this incentive plan provides a assured hourly wage while sharing the financial benefits of time savings equally between the worker and the employer.

![Halsey vs. Rowan Premium Bonus Comparison](/notes-media/tu-cost-and-management-accounting/unit-04/fig-02-halsey-vs-rowan.svg)

The total earnings equation under the standard 50% Halsey plan is:

$$\text{Total Earnings} = (T \times R) + 0.50 \times (S - T) \times R$$

Where:
- $T$ = Actual time taken (hours)
- $R$ = Hourly wage rate
- $S$ = Standard time allowed for the job
- $(S - T)$ = Time saved ($TS$)
- $0.50(S - T)R$ = Bonus earned (50% of the monetary value of time saved)

> **Mnemonic:** Remember Halsey's bonus rule: **Half of Time Saved** ($0.50 \times TS \times R$).

## Rowan Premium Bonus Plan
Devised by James Rowan, this plan shares time savings based on a proportional ratio rather than a fixed 50% percentage.

The total earnings equation under the Rowan scheme is:

$$\text{Total Earnings} = (T \times R) + \left(\frac{S - T}{S}\right) \times (T \times R)$$

Where:
- Bonus = $\left(\frac{\text{Time Saved}}{\text{Standard Time}}\right) \times \text{Time Taken} \times \text{Hourly Rate} = \left(\frac{S - T}{S}\right) T \times R$

**Key Mathematical Insights (Halsey vs. Rowan):**
1. When time saved is **less than 50% of standard time** ($TS < 0.50S$), the Rowan plan pays a **higher bonus** than the Halsey plan.
2. When time saved is **exactly 50% of standard time** ($TS = 0.50S$), both plans pay the **identical bonus**.
3. When time saved **exceeds 50% of standard time** ($TS > 0.50S$), the Halsey plan pays a **higher bonus** than the Rowan plan.
4. Under Rowan, total earnings can never exceed double the base hourly wage, automatically protecting management from loose standards and reckless worker rushing.

## Taylor's Differential Piece Rate System
Formulated by F.W. Taylor (the father of Scientific Management), this plan aggressively penalizes inefficient workers and heavily rewards efficient ones.

Taylor established two differential piece rates with no assured minimum wage:
1. **Below Standard Efficiency (< 100%):** Low piece rate (traditionally $80\%$ of normal piece rate).
2. **At or Above Standard Efficiency ($\ge 100\%$):** High piece rate (traditionally $120\%$ of normal piece rate).

> **Example:** Standard output is 50 units/day. Normal piece rate is NPR 10/unit.
> - Worker A produces 45 units (below standard): Paid $80\% \times 10 = \text{NPR } 8$/unit. Earnings = $45 \times 8 = \text{NPR } 360$.
> - Worker B produces 55 units (above standard): Paid $120\% \times 10 = \text{NPR } 12$/unit. Earnings = $55 \times 12 = \text{NPR } 660$.
> Worker B earns nearly double Worker A for a 22% increase in output.

## Gantt Task and Bonus System
Henry L. Gantt modified Taylor's harsh model by incorporating a **assured minimum time wage** for struggling workers:

1. **Output Below Standard (< 100% Efficiency):** Paid assured time wage ($T \times R$). No bonus.
2. **Output at Exactly Standard (100% Efficiency):** Paid assured time wage plus a $20\%$ bonus ($1.20 \times T \times R$).
3. **Output Above Standard (> 100% Efficiency):** Paid high piece rate on total output (e.g., $120\%$ of normal piece rate).

## Other Incentive and Group Bonus Systems
1. **Merrick's Multiple Piece Rate System:** A three-tier graduated piece rate system:
   - Up to $83\%$ efficiency: Normal piece rate
   - $83\%$ to $100\%$ efficiency: $110\%$ of normal piece rate
   - Above $100\%$ efficiency: $120\%$ of normal piece rate
2. **Barth Variable Sharing Plan:** Does not guarantee day wages; earnings are computed using the geometric mean:
   $$\text{Earnings} = R \times \sqrt{S \times T}$$
3. **Group Bonus Plans (Priestman's / Rucker Plan):**
   - Implemented when output depends on collective assembly team coordination rather than isolated individual effort.
   - If total team output exceeds the group standard, the bonus is distributed among group members pro-rata based on individual base wages.

**Worked Example: Halsey vs. Rowan Comparison**
> **Example:** A machinist in Biratnagar is assigned a job with a standard time of 10 hours ($S = 10$). The hourly wage rate is NPR 80 ($R = 80$). The machinist completes the task in 6 hours ($T = 6$).
>
> **Step-by-step calculation:**
> 1. Calculate time saved ($TS$):
>    $$TS = S - T = 10 - 6 = 4 \text{ hours}$$
> 2. Halsey Plan Earnings:
>    $$\text{Base Wage} = T \times R = 6 \times 80 = \text{NPR } 480$$
>    $$\text{Bonus} = 0.50 \times TS \times R = 0.50 \times 4 \times 80 = \text{NPR } 160$$
>    $$\text{Total Halsey Earnings} = 480 + 160 = \text{NPR } 640$$
>    $$\text{Effective Hourly Rate} = 640 / 6 = \text{NPR } 106.67 \text{ per hour}$$
> 3. Rowan Plan Earnings:
>    $$\text{Base Wage} = T \times R = 6 \times 80 = \text{NPR } 480$$
>    $$\text{Bonus} = \left(\frac{S - T}{S}\right) \times T \times R = \left(\frac{4}{10}\right) \times 480 = 0.40 \times 480 = \text{NPR } 192$$
>    $$\text{Total Rowan Earnings} = 480 + 192 = \text{NPR } 672$$
>    $$\text{Effective Hourly Rate} = 672 / 6 = \text{NPR } 112.00 \text{ per hour}$$
> Because time saved (4 hours) is less than 50% of standard (5 hours), the Rowan scheme yields higher total earnings (NPR 672 vs. NPR 640).

## Beyond the Syllabus
1. **Scanlon Plan:** Famous gainsharing system where worker bonuses depend on improving the ratio of labor cost to total production sales value.
2. **Bedaux Point Premium System:** Sets standards in "Bedaux Points" (B's) representing one minute of standard work, paying a 75% bonus on points saved.
3. **Labor Turnover Metrics:** Separation, Replacement, and Flux methods used by HR controllers to quantify the cost of worker attrition.

## Quick Revision Box
- Direct labor costs attach directly to products; indirect labor forms factory overhead.
- Time keeping tracks gate attendance; time booking tracks hours dedicated to specific job orders.
- Normal idle time is an indirect factory overhead; abnormal idle time is an operational profit/loss charge.
- Straight time wage: $\text{Earnings} = T \times R$; straight piece wage: $\text{Earnings} = N \times R_p$.
- Halsey Plan: $\text{Earnings} = (T \times R) + 0.50(S - T)R$.
- Rowan Plan: $ext{Earnings} = (T 	imes R) + \left(\frac{S - T}{S}\right) T imes R$.
- When time saved is $< 50\%$ of standard, Rowan pays more than Halsey; at $50\%$, both pay equally.
- Taylor's plan penalizes below-standard output ($80\%$) and rewards above-standard ($120\%$) with no assured base wage.

## Exam-Style Questions
### Short questions
1. Differentiate between time keeping and time booking.
2. What is idle time? Distinguish between normal and abnormal idle time.
3. State the total earnings formula under the Halsey 50% premium bonus plan.
4. State the bonus formula under the Rowan premium plan.
5. Why does Taylor's differential piece rate system not guarantee a minimum day wage?
6. When do the Halsey and Rowan premium plans produce the exact same total earnings?

### 5-mark questions
1. Standard time allowed for a job is 20 hours and the hourly wage rate is NPR 50. A worker completes the job in 16 hours. Calculate total earnings and effective hourly rate under: (a) Halsey Plan, and (b) Rowan Plan.
2. Compare the Time Wage System and Piece Wage System across output incentive, quality risk, supervisory cost, and income security.
3. Explain the treatment of normal idle time versus abnormal idle time in cost accounting.
4. Discuss the key features of the Gantt task and bonus system and explain how it improves upon Taylor's differential piece rate.

### 10-mark questions
1. Explain the objectives and mechanisms of labor cost control in a manufacturing enterprise. Detail the operational differences between Halsey and Rowan premium bonus plans with exact mathematical formulas, and prove mathematically and graphically under what time-saving conditions each plan pays higher earnings.
2. A manufacturing workshop provides the following job parameters:
   - Standard time allowed ($S$) = 16 hours; Basic hourly wage rate ($R$) = NPR 60
   - Job completed in: Case A = 12 hours, Case B = 8 hours, Case C = 4 hours
   Compute worker earnings and total labor cost under both the Halsey and Rowan premium plans for all three cases. Analyze the results and advise management on which plan protects against loose standards.

## Model Answers
**Question: Standard time allowed for a manufacturing operation is 12 hours. The hourly wage rate is NPR 75. A worker finishes the job in 9 hours. Compute the worker's total earnings and effective hourly wage rate under: (a) Halsey Premium Plan (50%), and (b) Rowan Premium Plan. (5 marks)**

**Model Answer:**
Given data:
- Standard time allowed ($S$) = 12 hours
- Actual time taken ($T$) = 9 hours
- Hourly wage rate ($R$) = NPR 75 per hour
- Time saved ($TS = S - T$) = $12 - 9 = 3$ hours

(a) Under Halsey Premium Plan:
$$\text{Base Time Wage} = T \times R = 9 \times 75 = \text{NPR } 675.00$$
$$\text{Bonus} = 0.50 \times (S - T) \times R = 0.50 \times 3 \times 75 = \text{NPR } 112.50$$
$$\text{Total Earnings} = 675.00 + 112.50 = \text{NPR } 787.50$$
$$\text{Effective Hourly Rate} = \frac{787.50}{9} = \text{NPR } 87.50 \text{ per hour}$$

(b) Under Rowan Premium Plan:
$$\text{Base Time Wage} = T \times R = 9 \times 75 = \text{NPR } 675.00$$
$\text{Bonus} = \left(\frac{S - T}{S}\right) 	imes T 	imes R = \left(\frac{3}{12}\right) 	imes 675.00 = 0.25 	imes 675.00 = 	ext{NPR } 168.75$$
$$	ext{Total Earnings} = 675.00 + 168.75 = 	ext{NPR } 843.75$$
$$	ext{Effective Hourly Rate} = \frac{843.75}{9} = 	ext{NPR } 93.75 	ext{ per hour}$$

Conclusion: The worker earns NPR 787.50 under Halsey and NPR 843.75 under Rowan. Because time saved (3 hours) is less than 50% of standard (6 hours), Rowan yields higher earnings.

**Question: Explain the complete theoretical architecture of labor remuneration and incentive wage schemes. Compare Halsey and Rowan bonus schemes in detail, explain Taylor's and Gantt's models, and analyze how incentive plans balance employer cost with worker motivation. (10 marks)**

**Model Answer:**
1. Theoretical Foundations of Labor Incentive Schemes:
Wages serve as both a cost to the employer and income to the employee. Simple time-rate systems provide security but discourage initiative; pure piece-rate systems encourage speed but jeopardize product quality and worker safety. Premium bonus systems resolve this conflict by combining assured time wages with incentive bonuses tied to time saved.

2. Comprehensive Halsey vs. Rowan Comparison:
- **Halsey Scheme:** The employer shares 50% of the value of time saved with the worker:
  $$E = (T 	imes R) + 0.50(S - T)R$$
- **Rowan Scheme:** The bonus is proportional to the fraction of standard time saved:
  $$E = (T 	imes R) + \left(\frac{S - T}{S}
ight) T 	imes R$$
- **Behavioral Comparison:**
  - When $TS < 0.50S$: Rowan pays more because $(S-T)/S > 0.50$.
  - When $TS = 0.50S$: Both plans pay the exact same total earnings.
  - When $TS > 0.50S$: Halsey pays more because Halsey's bonus continues rising linearly, whereas Rowan's bonus curve flattens and declines.
  - Rowan inherently protects employers from loose standard times because total earnings cannot exceed double base wage ($2 	imes T 	imes R$).

3. Scientific Differential Systems:
- **Taylor's System:** Sets two harsh piece rates ($80\%$ and $120\%$) with zero assured day wages. It eliminates low-productivity workers but causes employee anxiety.
- **Gantt Task and Bonus:** Humanizes Taylor's plan by guaranteeing base time wages for workers below standard ($< 100\%$), offering a $20\%$ bonus at standard, and paying high piece rates above standard.

4. Managerial Balance:
Effective incentive bonus systems lower overall factory cost per unit. Although the worker earns a higher hourly wage, total works cost decreases because fixed factory overhead is spread across higher output units completed in fewer total factory hours.

## Common Mistakes to Avoid
- Multiplying the Rowan bonus ratio by standard time instead of actual time taken ($T 	imes R$).
- Charging abnormal idle time (power cuts, breakdowns) to product cost; abnormal idle time must be charged to Costing P&L.
- Confusing time keeping (attendance at gates) with time booking (recording hours on specific jobs).
- Forgetting that when time saved is exactly 50% of standard, Halsey and Rowan pay identical amounts.
- In Taylor's differential system, assuming a minimum day wage is assured; Taylor provides no minimum wage guarantee.
