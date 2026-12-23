# Ars Logica · Essentials of Logic

## Review for Claude

**Start with Workbook p. 112, question 38, and the key on p. 171.** The argument is valid Ferio. Its major premise excludes every manufactured flying thing. One airplane settles the issue. Change **(a) to (b), valid, unsound**. The course produces the same argument and the same error. Findings 2–5 cover the other printed answer problems. Two have an extra correct choice, one asks a single question where the key expects several, and one probably overstates what has been proved.

**For the course, start with findings 6, 7 and 10.** Exercise XXI can pronounce an argument sound despite a false premise supplied by the exercise itself. Exercise VII draws the contrapositive on the wrong side of the diagram and can award credit for denying that a proposition has a contradictory. These three defects can be reproduced independently of the historical and interpretive questions below.

| Printed answer to check | What to verify |
|---|---|
| W 112, review 5, 38 | (b) replaces (a). |
| L 37, lesson 15, 5 | Both (b) and (d) work. |
| W 13, IV.3 | Both (a) and (c) work. |
| W 118, XXII.13 | None of the offered responses answers the counting question. |
| W 116, XXII.5 | The intended fallacy is recognizable. The claim of proof needs another premise. |

[Independent book audit and source ledgers](part-one.md) · [Checker files](checker/) · [Wrong answers](#wrong-answers) · [Doctrine](#wrong-doctrine) · [Citations](#wrong-citations) · [Ambiguities](#ambiguous-questions) · [Slips](#small-slips) · [Teaching differences](#teaching-differences) · [Source differences](#source-differences) · [Points for judgment](#points-for-judgment) · [Limits](#limits) · [Counts](#counts) · [Reproduction](#reproduction) · [Draw index](#draw-index)

### How to check the evidence

The page labels **L** and **W** are printed folios in the lesson book and workbook. Add 10 or 6 respectively for the PDF page. “L15.5” means Lesson 15, Study Check 5. “W IV.3” means Exercise IV, question 3. Review 5 is the cumulative review through Section Five. A reference following the question page generally locates its answer. In a review the exercise number identifies the group and the question number runs through the review.

The independent readers recorded their answers before opening the corresponding keys. They read all pages and both outlines for each lesson and inspected the diagrams as images. The book-only findings were committed separately before accessing the course. That record was then carried unchanged into this branch as `99d4c81`. The course comparison uses [main at 72539fe](https://github.com/gcrastinus/ars-syllogistica/tree/72539fed2bcd8a198b54915051ebbd4efe666a2b). File and line references throughout refer to that snapshot. The letters F, J, T and P identify the book record. C identifies additions during the comparison. They include two further observations about print, C1l and C2n. The numbering below groups related instances, including J02 with P20.

I retained affirmative import and the author’s O, valid weakened moods, the exceptional drawings, Aristotle’s modal rule in I.9, and the distinction between properties of propositions and syllogistic inference. A proposition could be intentionally false in a test of form. I challenged its truth when the answer or explanation relies on that truth. “Wrong answer” includes an answer the grader excludes or a false verdict given to a student. A defective reason can leave the selected letter intact. “Likely” indicates the wording admits a charitable reading or the textual evidence leaves room for another interpretation.

Course links open the lines reviewed at the fixed revision. The ledgers in Part One identify the texts, editions and checks for passages that did not produce a finding. “Wade” refers to the English *Outlines of Formal Logic* of John of St. Thomas. The diagram and formula notation uses S for the minor term, P for the major and M for the middle. In A(S,P) and similar expressions the subject comes first.

## Wrong answers

### 1. A manufactured object can fly · P01

- **Where** W 112, Review of Sections One to Five, Exercise XIX, question 38. Key W 171.
- **Current wording** “No things that can fly are things made by man” and “(a) Valid & sound”
- **Reason and evidence** EIO–1, Ferio. A bird in flight verifies the minor. One manufactured airplane refutes the major. A true conclusion cannot make this argument sound. See [reviews.py](checker/reviews.py) R5.38.
- **Course comparison** [ars-engine.js:940–985](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L940-L985), 1013–1027, 1073–1081, 1086–1114 and [index.html:3938](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3938), 5904–5926. Draw 18.1.166 reproduces the form and terms. Every flying example in the table is an animal. The gloss includes powered artifacts. A [USGS aircraft used for mapping](https://www.usgs.gov/publications/experimental-flights-using-a-small-unmanned-aircraft-system-mapping-emergent-sandbars) is also a tool. Adding that witness changes 46 XIX verdicts. See C4b for a different omission.
- **Smallest correction** Key (b), valid, unsound. In the course, also include a powered flying tool among the examples.
- **Found in** workbook, course. **Weight** wrong answer. **Confidence** sure.

### 2. The division of shoes has two correct diagnoses · F01

- **Where** L15.5 pp. 37, 46
- **Current wording** “Shoes into leather, canvas, and left-footed”
- **Reason and evidence** Key (b) catches the two bases. A right shoe made entirely of rubber falls under none, so (d) is also right. A left leather shoe also demonstrates overlap, for which there is no choice. See [one.py](checker/one.py).
- **Course comparison** [index.html:4053–55](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L4053-L4055) accepts only the mixed basis although the division also omits some shoes. The narrower question at [ars-engine.js:2751–54](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2751-L2754) does specify which rule to test.
- **Smallest correction** Accept (b) and (d) or replace (d) with a false diagnosis.
- **Found in** lesson book, course. **Weight** wrong answer. **Confidence** sure.

### 3. A saw also fits the proposed definition of a knife · F02

- **Where** W IV.3 pp. 13, 134
- **Current wording** “A knife is a tool with a blade for cutting”
- **Reason and evidence** A saw or axe meets (c) without being a knife. Hence (c) is too broad just like (a), contrary to the claim that the other three fit exactly. See [one.py](checker/one.py).
- **Course comparison** [ars-engine.js:2120–21](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2120-L2121), 2262–85 labels the blade definition sound. In draw 4/1/1 a triangle defined as a figure is accepted as too broad. The knife is rejected.
- **Smallest correction** Replace (c) with “A square is an equilateral right-angled quadrilateral.”
- **Found in** workbook, course. **Weight** wrong answer. **Confidence** sure.

### 4. Counting two things asks one question · P02

- **Where** W XXII.13 pp. 118, 173
- **Current wording** “Are these two things, a man and a horse, one thing or two?” The key selects (c), “By taking the question apart and answering the hidden one first.”
- **Reason and evidence** Counting the pair has the single answer “two.” No hidden question is conceded, despite (c). [De fallaciis ch. 18, §88107, account of several questions](https://www.corpusthomisticum.org/dp3.html) asks for two predications in one answer. Here the question concerns the number of a pair as a whole. The two judgments could even have the same truth value, so the qualification in Part One about needing different answers was too strong.
- **Course comparison** [ars-engine.js:3631–3635](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3631-L3635), 3691, 3752–3759. The bank and answer generator retain the defect. The running example at [ars-advanced.js:1747](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1747) supplies distinct truth values correctly.
- **Smallest correction** Ask “Are the man and the horse rational animals? Answer yes or no for both.” Change (c) to “Answer separately for the man and for the horse.”
- **Found in** workbook, course. **Weight** wrong answer. **Confidence** sure.

### 5. The reply about roads asserts its point · P03

- **Where** W XXII.5 pp. 116, 172
- **Current wording** “A conclusion really has been proved”
- **Reason and evidence** The reply asserts the usefulness and widespread use of roads. It supplies no proof of either. Treating use as a reason would need the extra premise that whatever everyone uses is useful. [Sophistical Refutations 5, conditions of refutation](https://classics.mit.edu/Aristotle/sophist_refut.1.1.html) distinguishes proving a different conclusion from refuting this one.
- **Course comparison** [ars-engine.js:3611–3615](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3611-L3615), 3672, 3736–3743. The reply may be understood as an implicit argument, but the generator credits an actual proof without specifying that extra premise.
- **Smallest correction** Supply “Everything that gives access to the hospital is useful. This road would give access. So it would be useful.” Keep the dispute about the site.
- **Found in** workbook, course. **Weight** wrong answer. **Confidence** likely.

### 6. The course declares an argument sound despite a false premise · C4a

- **Where** XXI, [index.html:3942](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3942), 6165–6176 and [ars-engine.js:3295–3338](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3295-L3338)
- **Current wording** “validity and soundness are both restored”
- **Reason and evidence** Only the supplied missing premise is tested for truth. In 19.3.364 the given A says all squares are scalene triangles. The conclusion says some squares are figures. Supply “All scalene triangles are figures.” This is valid AAI–1 with a true major and a false minor. In 650 typed problems with concrete terms, 474 of 1,356 accepted completions on 211 distinct prompts trigger this assurance despite a false given premise, even on the course’s own facts.
- **Smallest correction** Check the truth of both premises before declaring soundness. If just the added premise has been tested, state its truth alone. Preserve the acceptance of all valid completions.
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 7. The diagram of the contrapositive is reversed · C2a

- **Where** VII and Square of Opposition. [ars-engine.js:1209–1213](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1209-L1213),1349–1363, [index.html:5545–5548](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5545-L5548),5816–5821, [teacher-runner.js:434–437](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/teacher-runner.js#L434-L437)
- **Current wording** “pictured on the original circles”
- **Reason and evidence** The text reverses the terms in a contrapositive. The picture applies the complement signs to the original order. For All Z are G, All non-G are non-Z must shade the Z-only crescent. It shades G-only. For an O result the × is likewise on the opposite side. Every nonempty-result contrapositive tested was mirrored, 102 from A, 15 from E, 111 from O. The text keys themselves agree under J02’s assumptions. The student receives the right text and a picture for a different proposition.
- **Smallest correction** Pass the original circle identities to immMarks and map both signed terms to their own circles before shading or placing ×.
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 8. A book can include prose and verse · C1a

- **Where** III, [ars-engine.js:2517](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2517), 2614–37
- **Current wording** “Books into those written in prose and those written in verse”
- **Reason and evidence** The generator calls this sound. Boethius’s [Consolation, SEP §5](https://plato.stanford.edu/entries/boethius/) combines both. If the terms mean exclusively one form, it is omitted. In 3/2/85 the other three pairs also overlap, so there is no keeper on the inclusive reading.
- **Smallest correction** Divide books into those containing verse and those containing none.
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 9. Five definitions used as sound alternatives · C1b

- **Where** IV, [ars-engine.js:2124](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2124), 2136, 2176, 2180, 2225, 2262–85. The nest wording also occurs in W IV.11, 19 pp. 15–16 and [ars-engine.js:2337](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2337), where the kind causal is right.
- **Current wording** “A key is a shaped piece of metal”, “A seed is the part of a plant from which a new plant grows”
- **Reason and evidence** The designated sound choices exclude [wooden keys](https://globalegyptianmuseum.org/detail.aspx?id=2633), [roof windows](https://pro.veluxusa.com/products/roof-window), [squirrels’ nests](https://www.nps.gov/band/learn/nature/aberts-squirrel.htm) and [desk lamps](https://www.ikea.com/gb/en/p/korvsnoere-led-desk-lamp-dimmable-orange-30628698/) that are no vessel. The seed definition also fits a [rooted cutting](https://extension.illinois.edu/houseplants/cuttings). The key can reject an additional correct answer or accept the only purportedly sound choice when all four fail. See draws below.
- **Smallest correction** Drop these five controls from the sound pool until qualified. Use “bird’s nest” in the causal example.
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 10. “No contradictory” earns credit for unrelated operations · C2b

- **Where** VII. [ars-engine.js:1323–1329](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1323-L1329),1337–1341, [index.html:5785–5795](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5785-L5795), [teacher-runner.js:403–413](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/teacher-runner.js#L403-L413)
- **Current wording** The parser includes `no (converse|obverse|contrapositive|contradictory|equipollent)` among the forms of “none.”
- **Reason and evidence** Asked to convert an O, a pupil who writes “no contradictory” gets full credit. An O always has an A contradictory. This false answer passed all 625 null results, including 76 conversions of O, 50 contrapositions of I, 169 empty-subject contrapositions, 161 empty-subject obversions and 169 placements with no equipollent.
- **Smallest correction** Accept “none” and neutral equivalents. When a response names an operation, require that it be the one asked.
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 11. A tree can be grown for its blossom · C4b

- **Where** XIX and XXI, [ars-engine.js:949–954](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L949-L954), 1073–1074, 1086–1114. Compare W XIX.18 p. 77.
- **Current wording** “a plant grown for its blossom”
- **Reason and evidence** On this explicit sense of flower a tree planted for its blossom qualifies. See [Marshall University Arboretum, Japanese Flowering Cherry, Flowers](https://www.marshall.edu/arboretum/trees/japanese-flowering-cherry/). Yet the stored classes are disjoint. In 18.1.519 the EIO–1 argument denying that any flower is a tree is marked sound. A flowering cherry grown for display changes nine generated verdicts. The false minor that all animals are trees keeps W XIX.18 unsound on either reading.
- **Smallest correction** Either narrow the exercise’s flower class to exclude trees explicitly or include such a cherry. Retain W XIX.18 (b).
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 12. The objection about bats proves its own conclusion · C4e

- **Where** XX, [ars-engine.js:4098–4101](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4098-L4101), 4109–4110, 4148–4160
- **Current wording** “so not every flying thing has feathers”
- **Reason and evidence** A flying bat without feathers proves precisely that conclusion. It leaves “Every bird has feathers” untouched. The key calls the inference invalid, conflating relevance to the thesis with validity of the opponent’s argument. See draw 20.1.18.
- **Smallest correction** End the objection “so not every bird has feathers.” Then grant the fact about the bat and deny the inference as keyed.
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 13. What moving the upper jaw establishes · C4g

- **Where** XX, [ars-engine.js:4100–4101](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4100-L4101), 4117–4118, 4159
- **Current wording** “the crocodile moves its upper jaw”
- **Reason and evidence** Moving the upper jaw does not exclude moving the lower. The keyed full concession requires the missing exclusion. [History of Animals I.11, Thompson, paragraph on the two jaws](https://classics.mit.edu/Aristotle/history_anim.1.i.html) actually says “upper jaw only.” Compare [F. Wayne King, Alligator Behavior, pp. 1–2](https://ufdcimages.uflib.ufl.edu/UF/00/08/89/69/00001/UF00088969.pdf#page=1) on the old reports and the effect of the ground.
- **Smallest correction** Replace with “Every bird can fly” and “The ostrich is a bird and cannot fly.” Or grant the historical premise explicitly and include “only.”
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 14. Old ice cannot establish a frost last night · C4h

- **Where** XXI, [ars-engine.js:3448–3451](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3448-L3451)
- **Current wording** “There was a frost overnight” and “This is a necessary sign”
- **Reason and evidence** The accepted major says only that there has been a frost. Yesterday’s ice may persist through a mild night. The asserted converse fails too, for example in a heated bath. Draw 19.2.28 therefore lacks the premise required for the dated conclusion.
- **Smallest correction** Include “overnight” in the proposed major. Treat it as a refutable sign and cite the surviving ice.
- **Found in** course. **Weight** wrong answer. **Confidence** sure.

### 15. The marks already give a definition of a square · C1c

- **Where** adv-defdiv card 4, [ars-advanced.js:344–47](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L344-L347) and [ars-engine.js:2108](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2108), 2308
- **Current wording** “Signs leading toward the difference”
- **Reason and evidence** Four straight sides give the genus quadrilateral. Equal sides and right angles together give the defining difference in [Euclid I def. 22](https://mathcs.clarku.edu/~djoyce/java/elements/bookI/defI22.html). The elementary exercise expressly recognizes this. No one mark suffices, but denying that the marks together give the definition defeats the example.
- **Smallest correction** Ask for signs using equal perpendicular diagonals that bisect one another in a quadrilateral, as at [ars-engine.js:2852](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2852).
- **Found in** course. **Weight** wrong answer. **Confidence** likely.

### 16. A denial of an accusation lacks a shift of stress · C4i

- **Where** XXII, [ars-engine.js:3581–3585](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3581-L3585), 3647, 3752–3758
- **Current wording** “I never said he stole the money, so I have shown he did not steal it.”
- **Reason and evidence** The absence of an accusation can coexist with the theft. No change of stress is specified and no repetition with a new stress supports the conclusion. Restoring stress, as the answer advises, cannot supply the missing inference.
- **Smallest correction** Replace this item with a pair of readings that actually turn on pronunciation, as in the next item at 3648.
- **Found in** course. **Weight** wrong answer. **Confidence** likely.

### 17. Some third-figure items lack a precise answer · C3a

- **Where** Exercises XVI–XVII, [ars-engine.js:1962](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1962), 1969–1972, 1981–1982, 1995–2001, 2065–2070. [index.html:3918](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3918), 3922, 3925, 6127–6130, 6261–6270.
- **Current wording** “Contingently” or “Nothing follows.” In ordinary speech the corresponding contingent conclusion is accepted.
- **Reason and evidence** The modal difficulty in T13 reaches generated answers. Draw 16/3/128 gives “No H are D” with “Contingently, all H are F.” In Felapton the affirmative converts by limitation to a problematic I. In Ferison convert the particular affirmative simply. Both now have a plain E major and problematic I minor in figure I. [Prior Analytics I.21, 39b7–31, I.15, 33b25–32 and 34b19–35](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_I) supports the one-sided result that D need not belong to some F. Calling this two-sided adds a possibility the proof does not establish. The advanced lesson itself teaches the distinction. “Nothing follows” would also miss the weaker result. The issue in the printed rule is discussed under T13. No printed exercise answer depends on it.
- **Smallest correction** Omit these mixtures until a one-sided answer is available, or state and accept the one-sided conclusion. Keep the plain validity and the separate figure-II exception.
- **Found in** course. **Weight** wrong answer. **Confidence** likely.

### 18. The mixed-consequence grader rejects an equivalent answer · C3b

- **Where** XV from level III. [index.html:2932](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L2932), 3909–3910, 6191–6209. [ars-engine.js:1598–1605](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1598-L1605), 1617–1624, 6319–6326.
- **Current wording** “What follows, if anything, from these premises?” At 14/3/1 it accepts “No kittens are astronomers” and rejects “No astronomers are kittens”
- **Reason and evidence** These statements exclude exactly the same overlap. Similarly 14/3/7 accepts “Some hounds are calligraphers” and rejects its simple converse. [Prior Analytics I.2, 25a1–13](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_I) warrants both E and I conversions. The task does not say to copy the member in the given term order. No issue with the direct answer itself.
- **Smallest correction** Accept swapped terms for E and I after resolving any outer negation, or specifically ask for the other member or its contradictory in the given order.
- **Found in** course. **Weight** wrong answer. **Confidence** likely.

## Wrong doctrine

### 19. When demonstration requires causal premises · F03

- **Where** L 6–9, Lessons 3.1, 4.4 and 4.6, keys 15–16. Compare T2.
- **Current wording** “its premises must be true, necessary, and causal”
- **Reason and evidence** The reason given for (b) applies without qualification to *propter quid*. The planetary proof of L3.2 goes from effect to cause. St. Thomas explicitly restricts the condition of proceeding from the causes to *propter quid* in [In Post. An. I, lect. 23, nn. 2–7](https://www.corpusthomisticum.org/cpa1.html), especially n. 2.
- **Course comparison** [index.html:3243–46](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3243-L3246), 3288, 3293–96 requires a causal account without the qualification used at 3171 and 4654. The distinction in [ars-reviews.js:41](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L41) is sound.
- **Smallest correction** Keep (b). Add “in demonstration of the reasoned fact” to the demand for causal premises.
- **Found in** lesson book, course. **Weight** wrong doctrine. **Confidence** sure.

### 20. Scope alone cannot distinguish genus from difference · F04

- **Where** L12 p. 29, Full Study p. 148 point 5
- **Current wording** “said of more than the subject, it is the genus”
- **Reason and evidence** A constitutive difference can also extend beyond the subject. “Sentient” is in the essence of a horse and extends to dogs. It tells what kind of living thing the horse is, while “animal” answers what it is. [Porphyry, Isagoge III and VII](https://www.tertullian.org/fathers/porphyry_isagogue_02_translation.htm), especially III pp. 620–622, and [Boethius's Latin III.10, VI, VII.5](https://la.wikisource.org/wiki/Isagoge), where irrational is said of horses and oxen. The outline drops the lesson’s qualification about genus.
- **Course comparison** [index.html:3771](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3771). The two-question scheme appears again at [ars-engine.js:2999–3014](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2999-L3014). The generator excludes some troublesome instances, including “Man is rational” at 2836.
- **Smallest correction** Restrict the test to a species, a wider genus and the complete distinguishing difference within that genus. Distinguish what from what kind before testing scope.
- **Found in** lesson book, course. **Weight** wrong doctrine. **Confidence** sure.

### 21. Being in a place and the place itself · F05

- **Where** L14 pp. 33–35, 45 Q8 and p. 150, W II.4 pp. 6, 131
- **Current wording** “where is the place itself”
- **Reason and evidence** [Categories 4 and 6](https://classics.mit.edu/Aristotle/categories.1.1.html) gives “in the market-place” for where, but puts place itself under continuous quantity. [St. Thomas, In Metaph. V, lect. 9 n. 8](https://www.corpusthomisticum.org/cmp05.html) distinguishes the measure *locus* from the predication *ubi*. Q8 also asks about the “change” while explaining the resulting posture.
- **Course comparison** [index.html:3783](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3783), 4029–31 and [ars-engine.js:3238](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3238) identify where with place itself. The example and the answer posture remain sound.
- **Smallest correction** Write “where signifies being in a place.” Ask “Which feature differs between his two settled positions?” Keep posture.
- **Found in** lesson book, workbook, course. **Weight** wrong doctrine. **Confidence** sure.

### 22. The sense in which the senses judge · J01

- **Where** L 48, Lesson 17, Study Check 3 and answer L 73
- **Current wording** “the senses do not judge”
- **Reason and evidence** The intended answer (d) correctly locates the first truth and falsity *within the intellect*. The explanation rules out even sensory judgment, and the question omits the restriction to the intellect when offering (a) the senses. Aquinas, [*Posterior Analytics* I, lect. 1, n. 4, §79469](https://www.corpusthomisticum.org/cpa1.html), then [*De veritate* q. 1, a. 9, corpus, §51752, and a. 11, corpus](https://www.corpusthomisticum.org/qdv01.html). His words are “sensus vere iudicat de rebus”. Sense judges sensibles without reflecting on its conformity to the thing. See also [Boethius, *In Isagogen*, second commentary, §§1.01.04–06](https://www.documentacatholicaomnia.eu/03d/0480-0524%2C_Boethius%2C_In_Isagogen_Prophyrii_Commentorum_Editionis_Primae%2C_LT.pdf#page=1).
- **Course comparison** [index.html:3530–3533](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3530-L3533) repeats “the senses do not judge”. The qualification “of the intellect” is present at [index.html:3501](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3501),4623 and [recitation-quick.js:177](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L177).
- **Smallest correction** Ask “In which act of the intellect …?” and explain “The senses do not judge by intellectual composition and division.”
- **Found in** lesson book, course. **Weight** wrong doctrine. **Confidence** sure.

### 23. The idle premise in a reduction to the impossible · P04

- **Where** L46 p. 136, full outline p. 172, W XXII.11, 18, 20 pp. 118, 120, 173–174
- **Current wording** “chiefly in an argument to the impossible”
- **Reason and evidence** [De fallaciis 17, §88105](https://www.corpusthomisticum.org/dp3.html) expressly confines the deception to the return from an impossible conclusion to reject a premise. An unused premise in a direct proof is insufficient. In 18 the earth premise does not even share a term with the others despite the key. The triangle in 11 and life in 20 do.
- **Course comparison** [index.html:3961](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3961), [ars-engine.js:3622–3625](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3622-L3625), 3680–3683 and [ars-advanced.js:1746](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1746), 2268–2269. The definition and the earth example recur. The generator actually uses reductions throughout this group.
- **Smallest correction** Say “in a reduction to the impossible, blaming an idle premise for the absurdity.” In 18 try “Grant that this stone came from Rome.”
- **Found in** lesson book, workbook, course. **Weight** wrong doctrine. **Confidence** sure.

### 24. One answer demanded for several questions · P05

- **Where** L46 p. 136 and full outline p. 172, W XXII.6, 13, 15 pp. 117–119, 172–173
- **Current wording** “either answer grants it”
- **Reason and evidence** This describes only a loaded question. [De fallaciis 18, §88107](https://www.corpusthomisticum.org/dp3.html) also gives separate predications bundled into one demand. Moreover “Why is this plan so badly thought out?” presupposes a defect but takes no yes/no answer.
- **Course comparison** [index.html:3961](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3961) and [ars-engine.js:3631–3635](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3631-L3635), 3688–3691. The advanced account in [ars-advanced.js:1747](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1747), 2270 includes several predications and explains how the answers can differ.
- **Smallest correction** Define the general fault as demanding one answer where separate answers are needed. Describe the loaded why-question as involving a concealed assumption.
- **Found in** lesson book, workbook, course. **Weight** wrong doctrine. **Confidence** sure.

### 25. Opposite predicates need a separate test · P06

- **Where** L43 p. 125, W XX.4, 6 pp. 89–90, 161
- **Current wording** “what holds of one opposite, the contrary holds of the other”
- **Reason and evidence** Black and white are contraries and both are colors. [Topics II.8, direct and converse sequence](https://classics.mit.edu/Aristotle/topics.2.ii.html) warns that health follows vigor but disease need not follow weakness. The order sometimes reverses.
- **Course comparison** [index.html:3952](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3952) and [ars-engine.js:3926–3927](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3926-L3927), 3953, 3972, 4022–4045. A useful place to look for an argument is phrased as an unrestricted rule.
- **Smallest correction** “Test whether the contrary predicates follow from the contrary subjects, and in which direction.” Keep health and sickness as an illustration.
- **Found in** lesson book, workbook, course. **Weight** wrong doctrine. **Confidence** sure.

### 26. The plain categorical test cannot rule out every modal conclusion · T1

- **Where** L 106, Lesson 40, second paragraph. Restated twice on L 167. Related summary on L 104.
- **Current wording** “If the syllogism is invalid by the general rules, nothing follows in any mode.”
- **Reason and evidence** In [Aristotle, Prior Analytics I.13, 32a29–b3, I.14, 33a6–20 and 33b18–24](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_I), a two-sided contingent premise allows a change of quality with terms and quantity kept. Take a contingent A major M–P and a contingent E minor S–M. AEA-1 fails the plain test. Yet Aristotle allows the minor to become a contingent A, giving a contingent A conclusion by Barbara. He distinguishes the imperfect proof that needs this step from direct inference as the premises stand. Even two contingent negatives can be handled this way in figure I. See also I.20, 39a20–28 and [De natura syllogismorum, paragraph beginning “Si vero fiat ex utraque de contingenti”](https://www.corpusthomisticum.org/xps.html). No printed XVII item requires this change. Its case with two contingent premises, #7, is in figure II, for which the book correctly gives no conclusion.
- **Course comparison** [index.html:3923](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3923), 6265 teach the plain-form veto even in modal reasoning. [ars-engine.js:1987–1995](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1987-L1995) deliberately excludes the contingent counterexamples. [ars-advanced.js:1219](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1219) and [recitation-sections.js:58](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L58) teach the very exception needed here.
- **Smallest correction** “For the forms used here, first test the categorical form. In other cases a contingent premise may first need conversion in quality.” Retain the exception for figure II in the shorter summary.
- **Found in** lesson book, course. **Weight** wrong doctrine. **Confidence** sure.

### 27. Medieval commentators disagreed on the mixed modal rule · T4

- **Where** L 107, Lesson 40, note on Theophrastus. See the related explanations on 119, #1 and #6, and the outline on 167.
- **Current wording** “The medieval commentators ... all follow Aristotle on this point.”
- **Reason and evidence** The lesson correctly follows Aristotle I.9. John Buridan, in *Tractatus de consequentiis* IV.2, theorem 16, limits the inference from a necessary major and an assertoric minor to a particular necessary conclusion in the unqualified case. I read the translated passage in [Stephen Read, “John Buridan’s Theory of Consequence and his Octagons of Opposition,” pp. 19–20](https://www.st-andrews.ac.uk/~slr/Buridan_Octagon.pdf#page=19). The Hubien edition itself was not checked. The [anonymous Summa totius Logicae Aristotelis VII.13](https://www.corpusthomisticum.org/xpl.html) supports the lesson's rule. The [anonymous De natura syllogismorum, paragraph “Si ergo sit mixtio de inesse et necessarii”](https://www.corpusthomisticum.org/xps.html) specifies an assertoric premise *simpliciter*, excluding *ut nunc*. St. Thomas quotes the rule as Aristotle's in [Super Sent. I d.38 q.1 a.5 obj.5 and reply, 2801, 2811](https://www.corpusthomisticum.org/snp1035.html) and [De veritate 2.12 obj.4 and reply](https://www.corpusthomisticum.org/qdv02.html). His replies distinguish scope of necessity. The objections cite Aristotle. The replies do not independently endorse every interpretation.
- **Course comparison** [index.html:3926](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3926) says all followed Aristotle. [ars-advanced.js:1222–1223](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1222-L1223), 2162–2163 and [recitation-sections.js:58](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L58) add qualifications about the minor and say the medieval commentators did not adopt the rival rule. Dissent from one rule need not mean agreement on the other.
- **Smallest correction** Say “The rule appears also in the *Summa totius Logicae* transmitted under St. Thomas’s name.” Cite the actual passages in St. Thomas if retained. No change to the Aristotle key.
- **Found in** lesson book, course. **Weight** wrong doctrine. **Confidence** sure.

### 28. A legitimate change of supposition in Barbara · C1d

- **Where** adv-supp cards 6, 8, [ars-advanced.js:427–31](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L427-L431), 1997, 2003, [recitation-brief.js:67](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-brief.js#L67), [recitation-quick.js:695](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L695), [recitation-sections.js:34](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L34), [ars-engine.js:4601](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4601)
- **Current wording** “a change in a term’s supposition is enough to spoil an inference”
- **Reason and evidence** In Barbara, every animal is mortal and every man is an animal, so every man is mortal. Animal is distributive in the major and merely confused in the minor. This follows from [John of St. Thomas, Wade II.12, rules 2–3, pp. 67–68](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=85). The inference passes all 256 patterns in [one.py](checker/one.py). The same shift occurs in the generator’s own valid arguments at [ars-engine.js:4591](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4591).
- **Smallest correction** Require a common middle taken in the same sense. Distinguish a change of reference from legitimate changes of distribution.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 29. Members jointly exhaust a genus · C1e

- **Where** adv-defdiv card 3, [ars-advanced.js:287](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L287), 1957 and [recitation-sections.js:29](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L29)
- **Current wording** “each member contains everything under the step before it”
- **Reason and evidence** This reverses inclusion. After dividing animal, the rational branch contains no horse. [Posterior Analytics II.13](https://classics.mit.edu/Aristotle/posterior.2.ii.html) requires the division as a whole to exhaust the preceding genus.
- **Smallest correction** Say “the members together exhaust the preceding whole.”
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 30. The range of a universal for a nominalist · C1f

- **Where** adv-pred card 8 and review round 3, [ars-advanced.js:29–30](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L29-L30), 1917, [recitation-sections.js:22](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L22) and [ars-reviews.js:172](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L172)
- **Current wording** “only a summary of the cases observed”
- **Reason and evidence** Denying an extramental common universal does not restrict the range of “every” to observed individuals. The course calls Ockham a nominalist at [ars-advanced.js:422](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L422). [Ockham, Summa logicae II.4](https://www.logicmuseum.com/wiki/Authors/Ockham/Summa_Logicae/Book_II/Chapter_4), opening rule and final animal example, requires the predicate to hold of everything for which the subject stands.
- **Smallest correction** Ask whether a nominalist’s universal assertion can extend to unobserved individuals. It can.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 31. External and internal senses · C1g

- **Where** III division by powers, [ars-engine.js:2687](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2687), 2724 vs 1048, 2412. Related W III.13 pp. 11, 133 gives just the kind.
- **Current wording** “the sensitive power … is divided into the five powers under it”
- **Reason and evidence** The five listed exhaust the external senses. [ST I q. 78 aa. 3–4](https://www.corpusthomisticum.org/sth1077.html) also treats the internal senses. W III.13’s answer stays the same.
- **Smallest correction** Insert “external” in the example and its rationale.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 32. The workshop omits existence conditions · C2c

- **Where** Square of Opposition help. [index.html:2685–2688](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L2685-L2688),5530–5548. Compare L 68.
- **Current wording** “fully truth-preserving”, “truth passes both ways”
- **Reason and evidence** This makes the operations unrestricted equivalences. For empty S, No S are P holds and All S are non-P fails. With S and P the same inhabited universe, All S are P holds and All non-P are non-S fails. The exceptions are explicitly taught at [index.html:3812](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3812) and [ars-advanced.js:565–566](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L565-L566),646–657. See Buridan under J02.
- **Smallest correction** Condition the help and workshop results on inhabited subjects in the required steps, including non-P where needed.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 33. E supplies no witness for O · C2d

- **Where** VII square feedback. [ars-engine.js:1215–1221](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1215-L1221),1412, [index.html:5833–5834](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5833-L5834), [teacher-runner.js:451–452](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/teacher-runner.js#L451-L452)
- **Current wording** “existential import supplying the witness”
- **Reason and evidence** This reason for A to I is also given for E to O, 73 times with E true and 77 times with E false in the sample. Take S empty. E and O are true and no S exists. The truth-value key is right.
- **Smallest correction** Retain the general rule that truth descends. Add the witness clause only for A to I.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 34. What denying necessity or impossibility leaves open · C2e

- **Where** VIII modal square. [ars-engine.js:1852](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1852),1875–1876, [index.html:6238](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L6238), [teacher-runner.js:842](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/teacher-runner.js#L842)
- **Current wording** “leaves it possibly so and possibly not”
- **Reason and evidence** A false necessity gives possible-not but leaves positive possibility open. An impossibility also lacks necessity. A false impossibility instead gives possible, leaving possible-not open. A necessary truth shows why. The same hint is sent after a wrong response in both cases, 79 and 91 prompts respectively. The computed answer “undetermined” is correct.
- **Smallest correction** “The opposite particular is true. The particular below the false universal remains undetermined.”
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 35. Two outlines contradict the modal lesson · C2f

- **Where** advanced modal card 2. [recitation-quick.js:810](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L810), [recitation-brief.js:79](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-brief.js#L79), loaded by [recitation-adapter.js:29–31](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-adapter.js#L29-L31) and [recitation.js:250–256](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation.js#L250-L256)
- **Current wording** “affirmative when both are affirmative or both are negative”
- **Reason and evidence** These outlines make “It is possible that he does not breathe” negative. The card at [ars-advanced.js:707](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L707),736–739,2043–2044, [recitation-sections.js:41](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L41) and [ars-reviews.js:318](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L318) correctly take the quality of the whole from the mode. [Aristotle, On Interpretation 12, Edghill, on the denial of “it may not be”](https://classics.mit.edu/Aristotle/interpretation.2.2.html). [John of St. Thomas, Wade II.21, pp. 90–91](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=107) marks mode and dictum separately.
- **Smallest correction** Use the wording already in [recitation-sections.js:41](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L41).
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 36. Negating an exclusive disjunction · C2g

- **Where** internal set 23 rules at [ars-engine.js:4616](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4616). Compare [ars-advanced.js:833](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L833).
- **Current wording** “the contradictory of a disjunctive is a copulative of them”
- **Reason and evidence** The rules include both strict and broad disjunctions. If both parts are true, “either, but not both” is false, and “neither” is also false. The contradictory of the strict form allows both true as well as both false. The generator at [ars-engine.js:4722–4740](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4722-L4740),4825–4848 uses the broad form for the contradiction rule.
- **Smallest correction** Add “broad” before “disjunctive”, as in the advanced lesson.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 37. An empty subject would make both A and O false · C4c

- **Where** XIX and XXI, [ars-engine.js:1013–1027](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1013-L1027), 1097–1101, [index.html:6171–6175](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L6171-L6175)
- **Current wording** `return ex.some(a=>!ey.has(a.id))`
- **Reason and evidence** With an empty subject, A returns false and O also returns false. The required contradictory of A is true. The checker calls this function with an empty test set. O alone differs from the required result. Every current production term has an instance, so this is a latent defect. The A explanation also lacks a case for absence of any subject.
- **Smallest correction** Return the negation of the A condition for O. For false A with no subject, explain the missing instance.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 38. The definition of habit excludes infused habits · C4d

- **Where** XIX, [ars-engine.js:874–879](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L874-L879), 1036, 1042
- **Current wording** “formed by repeated acts”
- **Reason and evidence** The unqualified definition of habit excludes the infused habits which the same table and gloss recognize. [St. Thomas, ST I–II q. 51 aa. 3–4, corpus](https://www.newadvent.org/summa/2051.htm) also allows some habits from one act.
- **Smallest correction** End the gloss at “well or ill.”
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 39. A missing diagram mark is explained as existence asserted by O · C3c

- **Where** IX, Celaront, Cesaro, Felapton, Fesapo. [index.html:5890–5893](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5890-L5893) and [ars-engine.js:791–794](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L791-L794).
- **Current wording** “The conclusion requires that existence” and “The conclusion asserts an existence.”
- **Reason and evidence** These are EAO forms. Their affirmative premises provide existence. The course convention permits O with an empty subject, so O itself requires none. For example Celaront's conclusion is true even for empty S. Distinguish what the premises guarantee, what the drawing needs and what O asserts. Compare [index.html:3868](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3868) and [ars-engine.js:517](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L517).
- **Smallest correction** For O say “The drawing uses that existence to place a mark. The O conclusion itself asserts no existence.”
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 40. Strict contingency is treated as a weaker degree of necessity or actuality · C3d

- **Where** XVII, [ars-engine.js:1952](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1952), 2008–2012. [index.html:3922](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3922) and 6272.
- **Current wording** “This answer weakens further than the premises require.”
- **Reason and evidence** With a necessary conclusion, a pupil who picks strict contingency asserts that the opposite is possible. This conflicts with necessity. Even a plain assertion leaves open that the proposition is necessary. Thus neither entails strict contingency. A true weakening of a necessary conclusion is one-sided possibility. See [Prior Analytics I.13, 32a18–29](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_I), plus the course's two-sided definition at [index.html:3922](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3922). The key correctly rejects the selection.
- **Smallest correction** Give separate feedback when strict contingency is chosen. Explain that no possibility of the opposite was established. Reserve the ranking language for actual weakening.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 41. A converted particular does not say everything the original universal says · C3e

- **Where** Reduction, card 6 question 2. [ars-advanced.js:1101–1102](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1101-L1102), 1182–1189, 2136–2138. [recitation-sections.js:54](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L54) and [recitation-quick.js:1106](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L1106).
- **Current wording** “The two conclusions say the same thing” and “nothing is false, weaker, or changed in meaning.”
- **Reason and evidence** This works for the simple conversions in Celantes and Dabitis. In the adjacent Baralipton example “Every poet is imaginative” yields “Something imaginative is a poet” only by limitation. Two poets of whom just one is imaginative make the latter true and the former false. Barbara is justified from the original premises. The indirect conclusion alone cannot restore the universal. Compare the correct treatment of Bramantip at 1186–1189. The quick recitation also extends restoration of premise order to all five indirect moods. Fapesmo and Frisesomorum still require conversion of their premises, as the full lesson says. The original wording of Maritain at this place was not checked.
- **Smallest correction** Restrict the equivalence to E and I. For Baralipton, draw Barbara afresh and convert its conclusion by limitation. Restore the two exceptions in the quick recitation.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 42. The free diagram readout can report an affirmative with an empty subject · C3f

- **Where** Three-circle lab, [ars-engine.js:1695–1707](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1695-L1707), 1723–1726, 1758–1765. [index.html:5430–5453](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5430-L5453). Compare the two-circle case at [ars-engine.js:1671–1683](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1671-L1683).
- **Current wording** “The shading asserts” and “∴ All S are P.”
- **Reason and evidence** Shade all of S, the cells S, SM, SP and SPM. The readout lists both “All S are P” and “No S are P” even as the explicit warning rules out any affirmative about S. A shaded difference alone cannot warrant A when its subject is expressly empty under this convention. In the two-circle case shade A and AB to reproduce the first issue.
- **Smallest correction** Suppress affirmative readings with an entirely shaded subject. Keep the warning and the intended shorthand for entering A.
- **Found in** course. **Weight** wrong doctrine. **Confidence** sure.

### 43. Bubbles alone cannot demonstrate boiling · C4k

- **Where** supplementary set 26, [ars-engine.js:5502–5503](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L5502-L5503), 5529–5538
- **Current wording** “Water that bubbles throughout is heated to boiling”
- **Reason and evidence** Force air through cold water at many points. It bubbles throughout without boiling. The middle can suggest the cause but cannot demonstrate this fact without an exclusion of other causes. The direction of the proposed reasoning is recognizable. Compare [St. Thomas, In Post. An. I, lect. 23, nn. 2–7](https://www.corpusthomisticum.org/cpa1.html) on demonstration from the effect.
- **Smallest correction** Specify a setup in which only boiling can account for these bubbles, or drop this example from the pairs of demonstrations.
- **Found in** course. **Weight** wrong doctrine. **Confidence** likely.

## Wrong citations

### 44. The Coriscus example runs in the other direction · P07

- **Where** W XXII.8, 16 pp. 117, 119, 172–174. Related example in L46 pp. 134–136
- **Current wording** “The case given in De fallaciis ... I know the man who is coming”
- **Reason and evidence** [Ch. 12, §88095, first mode](https://www.corpusthomisticum.org/dp3.html) starts with knowing Coriscus and ends with knowing the approaching man. The passage permits the reverse direction as a type. Only the keys claim this is the actual example.
- **Course comparison** [ars-engine.js:3605](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3605), 3666, 3775–3780 reverses the argument and claims direct attribution. Compare [index.html:3958](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3958), 4497 for the illustration. The direct attribution is the issue.
- **Smallest correction** Say “A reversal of the example in De fallaciis” in the workbook. Leave the classification.
- **Found in** workbook, course. **Weight** wrong citation. **Confidence** sure.

### 45. The reason attributed to Aristotle for preferring affirmative demonstration · T3

- **Where** L 80, Lesson 29 final paragraph, also 160, full outline #6.
- **Current wording** “since it shows the cause by which something is.”
- **Reason and evidence** [Posterior Analytics I.25, Owen's translation, chapter 25](https://en.wikisource.org/wiki/Organon_%28Owen%29/The_Posterior_Analytics/Book_1) does prefer affirmative demonstration. The reasons include fewer kinds of premise, the priority of affirmation, and the dependence of negative demonstration on affirmation. The book's reason fails to distinguish the two. As the next sentence says, a negative conclusion too can be explained by its cause. [St. Thomas, Expositio Posteriorum I, lect. 39, nn. 5–9, 79810–14](https://www.corpusthomisticum.org/cpa1.html) sets out the reasons.
- **Course comparison** [index.html:3644](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3644), [recitation-sections.js:17](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L17). The course also makes this reason the required answer at [ars-reviews.js:128](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L128), Third Act, round 2, card 4.
- **Smallest correction** Replace the causal clause with “since a negative demonstration needs an affirmative premise, while an affirmative demonstration needs no negative one.”
- **Found in** lesson book, course. **Weight** wrong citation. **Confidence** sure.

### 46. Attribution of the oyster example · P08

- **Where** L42 p. 121
- **Current wording** “according to the De Anima the oyster is an animal without sight”
- **Reason and evidence** [De anima II.2–3](https://classics.mit.edu/Aristotle/soul.2.ii.html) gives animals with touch alone. I did not find an oyster there. [History of Animals IV.8, discussion of testaceans](https://classics.mit.edu/Aristotle/history_anim.4.iv.html) withholds certainty about their sight. This concerns the attribution.
- **Course comparison** [index.html:3938](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3938) explicitly repeats the attribution. [ars-engine.js:899](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L899), 909 uses the oyster in the subject matter.
- **Smallest correction** Say “De anima II.2–3 allows that some animals have touch without sight.”
- **Found in** lesson book, course. **Weight** wrong citation. **Confidence** likely.

### 47. The position of having in the Categories · C1h

- **Where** II, [ars-engine.js:3207–10](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3207-L3210)
- **Current wording** “Aristotle’s tenth category … (Categories 4)”
- **Reason and evidence** [Categories 4, 1b25–2a4](https://classics.mit.edu/Aristotle/categories.1.1.html) puts having eighth, followed by action and passion. Tenth is the teaching order at [ars-engine.js:3119–20](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3119-L3120).
- **Smallest correction** Use “one of Aristotle’s ten categories.”
- **Found in** course. **Weight** wrong citation. **Confidence** sure.

## Ambiguous questions

### 48. Why a demonstration may still call for persuasion · F06

- **Where** L3.5 pp. 7, 15, outlines pp. 141–142
- **Current wording** “Where there is a demonstration, persuasion is not needed”
- **Reason and evidence** [Rhetoric I.1–2](https://classics.mit.edu/Aristotle/rhetoric.1.i.html) expressly gives the case where exact knowledge fails to persuade an audience and popular appeals are needed. St. Thomas [In Post. An. I, lect. 1 n. 6](https://www.corpusthomisticum.org/cpa1.html) describes the listener’s degree of assent. Equal evidence is a possible case, not a limit.
- **Course comparison** [index.html:3261–64](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3261-L3264) says persuasion is unnecessary wherever there is demonstration. Compare the wider use in teaching at 3173.
- **Smallest correction** Ask which situation illustrates the particular stage just described. Remove the categorical exclusion.
- **Found in** lesson book, course. **Weight** ambiguous question. **Confidence** sure.

### 49. The mental term is the product of an act · F07

- **Where** L10.3 pp. 23–24, 42 and p. 147
- **Current wording** “matches an act of the mind with its expression”
- **Reason and evidence** (c) pairs a product, the mental term, with its spoken sign. No option gives the requested act properly paired. See [Maritain, Introduction §3 pp. 5–6](https://www.scribd.com/document/434908934/An-Introduction-to-Logic), table of operation, product and sign, and [ST I–II q. 90 a. 1 ad 2](https://www.corpusthomisticum.org/sth2090.html).
- **Course comparison** [index.html:3353–54](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3353-L3354), 3438–41 and 4609 pair a mental term with a spoken term as though the former were an act.
- **Smallest correction** Ask for the product of simple apprehension paired with its spoken sign.
- **Found in** lesson book, course. **Weight** ambiguous question. **Confidence** sure.

### 50. A missing rule in the positivity question · F08

- **Where** W IV.5 pp. 14, 134
- **Current wording** “Three of these break the rule shown”
- **Reason and evidence** The page image starts with Q5 and has no rule beneath it. The immediately preceding Q4 asks about convertibility. The key invokes positivity, last printed at Q1.
- **Course comparison** [ars-engine.js:2267](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2267), 2281–85 sets the rule for the displayed-rule questions and changes the instruction at Level V. [index.html:5713](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5713) and [ars-engine.js:6208](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L6208) display the supplied rule.
- **Smallest correction** Repeat the rule requiring a positive account when available.
- **Found in** workbook. **Weight** ambiguous question. **Confidence** sure.

### 51. Whose opinion counts as accepted · P10

- **Where** W XX.2 pp. 88, 161, Review 5 XX.39 pp. 112, 171
- **Current wording** “best training for the mind”, “let run its course”
- **Reason and evidence** The key presupposes expert agreement and popular dissent. Neither follows from a proposed opinion. Under [Topics I.1, 100b21–23](https://classics.mit.edu/Aristotle/topics.1.i.html) who grants it matters. XX.8 does give the missing information.
- **Course comparison** [ars-engine.js:4058–4078](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4058-L4078), especially 4064 and 4066, assigns the opinion to a group before the student sees evidence of who holds it.
- **Smallest correction** Stipulate the agreement and its extent in each question. Avoid an unqualified medical example.
- **Found in** workbook, course. **Weight** ambiguous question. **Confidence** sure.

### 52. Ownership and authorship are compatible · P13

- **Where** W XXII.10 pp. 118, 173
- **Current wording** “So the son inherited nothing Aristotle wrote”
- **Reason and evidence** [De fallaciis 5, §88081 and 7](https://www.corpusthomisticum.org/dp3.html) supports the double reading of “of Aristotle.” But Aristotle could own a copy of his own work. Neither reading warrants excluding all his works from the entire inheritance.
- **Course comparison** [ars-engine.js:3580](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3580), 3645. The illustration in the explanation gives the two readings, while the bank adds the unwarranted exclusion.
- **Smallest correction** End “So the son inherited a work written by Aristotle,” having specified only ownership at the start.
- **Found in** workbook, course. **Weight** ambiguous question. **Confidence** sure.

### 53. Two kinds of ambiguity in “present” · P14

- **Where** W XXII.17 pp. 119, 174
- **Current wording** “present the present at present”
- **Reason and evidence** Only the verb changes stress. The gift and the current time remain different senses under the same stress. This lets (d) diagnose part of the very same example. Compare [De fallaciis 5–6, 9](https://www.corpusthomisticum.org/dp3.html), unchanged versus changed sound.
- **Course comparison** [ars-engine.js:3581–3585](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3581-L3585), 3650. The bank assigns the entire argument to accent.
- **Smallest correction** Use just the verb and gift. Say “two” in both places. Keep (b).
- **Found in** workbook, course. **Weight** ambiguous question. **Confidence** sure.

### 54. Knowing a fact and knowing its cause · T2

- **Where** L 81, Lesson 29 #4 and explanation on 114. L 83, Lesson 30 #2 and explanation on 115. Compare the correct qualification on 82 and 160.
- **Current wording** “In a demonstration that reason is the cause” and “Premises that are necessary, better known than the conclusion, and causal.”
- **Reason and evidence** The word “can” in 29.4(c) is sound. The explanation and 30.2 make causal priority necessary in every demonstration. [Posterior Analytics I.13, the planets example](https://classics.mit.edu/Aristotle/posterior.1.i.html) uses the effect as middle to demonstrate the fact of nearness, then reverses the order to explain the effect. [St. Thomas, Expositio Posteriorum I, lect. 23, nn. 3, 6–7, Corpus Thomisticum 79660, 79663–64](https://www.corpusthomisticum.org/cpa1.html) distinguishes demonstration *quia* from *propter quid* explicitly. Choice (c) is the intended answer to 30.2 under the stricter reading. This is the question-level consequence of the condition discussed in F03.
- **Course comparison** [index.html:3697–3699](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3697-L3699), 3715–3718 require a cause without qualification, as does 3295. The qualification “in the strictest sense” survives at 3645, [recitation-sections.js:18](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L18) and [recitation-quick.js:315](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L315).
- **Smallest correction** Add “in the strictest sense” to 30.2 and both explanations, or use “demonstration of the reason why.”
- **Found in** lesson book, course. **Weight** ambiguous question. **Confidence** sure.

### 55. Existence assumptions for obversion and contraposition · J02 / P20

- **Where** L 69, Lesson 26, Study Check 2 and answer L 77. W 28 and 30, Exercise VII 3 and 17, answers W 141. Also P20, L 68 and W Review 6, VII.13, pp. 123, 176.
- **Current wording** “All S are non-P”, “All non-C are non-G”, “All T are non-B” In P20, “No T are K” gives “Some non-K are not non-T”.
- **Reason and evidence** The named forms are correct, but the instructions leave their force unclear. A direction to give a form differs from asking what follows, with “none” available in VII. The negative premises supply no S or T. Even if G and C both have instances, C may exhaust the domain. Take a one-member universe with G and C both the whole and T and S empty. The three given propositions hold and all three proposed results are false because their subjects are empty. Compare [Buridan, *Quaestiones in analytica priora* I, q. 12, closing discussion of contraposition](https://www.logicmuseum.com/wiki/Authors/Buridan/Quaestiones_in_analytica_priora/Liber_1/Q12), which uses man and being. Compare also [*Tractatus de consequentiis* I.8.107 quoted in note 16](https://plato.stanford.edu/entries/square/notes.html). L 68 supplies the general caveat. In Review 6, take T and K both empty in a one-object domain. E(T,K) holds. O(non-K,non-T) fails because both complements are the whole. See [reviews.py](checker/reviews.py), R6.13.
- **Course comparison** [index.html:3809–3812](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3809-L3812),4107–4112,5687 and [ars-engine.js:1198–1213](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1198-L1213),1297–1321. Letter questions leave existence tacit except when the question specifies an empty subject. The griffin exception agrees with L 69. At [ars-advanced.js:565–566](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L565-L566) the example of non-being makes explicit that even the complement must be considered. See C2c for a stronger claim in the workshop.
- **Smallest correction** Add “Assume the terms needed for the operation, including complements, have instances unless stated otherwise.” For the individual items only S, non-C and T respectively need stipulating. Keep the empty-subject exceptions in VII 14 and 19. For Review 6.13 suppose T is inhabited.
- **Found in** lesson book, workbook, course. **Weight** ambiguous question. **Confidence** likely.

### 56. Building and healing without a subject · P09

- **Where** W Review 3 II.4 pp. 79, 158 and Review 6 II.4 pp. 121, 175
- **Current wording** “building”, “Healing”
- **Reason and evidence** A building can name the house (a) or the work (d). Healing a wound and a wound healing likewise put the agent and patient in different positions, making (a) compete with (b) in the latter review. Compare [Categories 4](https://classics.mit.edu/Aristotle/categories.1.1.html), doing and undergoing.
- **Course comparison** [ars-engine.js:3151](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3151), 3177 and following. The two single words can be offered as choices under action. In a question that already supplies an agent the ambiguity would disappear.
- **Smallest correction** Use “he is building a house” and “the doctor is healing a patient.”
- **Found in** workbook, course. **Weight** ambiguous question. **Confidence** likely.

### 57. What the counterexample about a promise defeats · P11

- **Where** W XX.3 pp. 88, 161
- **Current wording** “So promises need not be kept”
- **Reason and evidence** One counterexample defeats “all” but does not dispense with promises in general. On the weaker reading (b) narrows the claim. On the stronger reading (a) denies the consequence. The key (d) adds a circumstance without specifying two meanings. [ST II–II.120.1 corpus](https://www.newadvent.org/summa/3120.htm) treats a sword dangerous to return. See [II–II.110.3 ad 5](https://www.newadvent.org/summa/3110.htm).
- **Course comparison** [ars-engine.js:4093–4108](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4093-L4108), 4148–4161. The distinction and the reply that narrows a claim both appear among the responses.
- **Smallest correction** State “Every promise without exception” and conclude “So at least one promise should not be kept.” Key (b).
- **Found in** workbook, course. **Weight** ambiguous question. **Confidence** likely.

### 58. A name and a definition give competing answers · P12

- **Where** W XX.10 pp. 91, 162 and Review 5 XX.40 pp. 113, 171
- **Current wording** “A ‘manuscript’ means something written by hand”
- **Reason and evidence** The stipulated meaning doubles as the operative definition. Substituting it and applying “whatever does not fit the definition ...” works just as well. Printing also does not logically exclude later handwriting on the same item.
- **Course comparison** [ars-engine.js:3980](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3980), 4022–4045. The nominal place is keyed even though the operative definition is given. Compare the classification of definitions at 2300.
- **Smallest correction** Ask which place the appeal to the roots *manus* and *scriptum* invokes. Drop the competing definition option or add the explicitly etymological step.
- **Found in** workbook, course. **Weight** ambiguous question. **Confidence** likely.

### 59. Two answers to an unqualified “What follows?” · T5

- **Where** L 95, Lesson 35 #1, key 117.
- **Current wording** “What follows?” with (b) “Some M are S” and (d) “Some S are P.”
- **Reason and evidence** (d) is uniquely correct as a syllogistic conclusion. (b) also states the same fact as the minor “Some S are M” by simple conversion. The latter is a property of I. Only (d) eliminates the middle term. See [Prior Analytics I.2, 25a5–12](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_I). The preceding page supplies the intended restriction.
- **Course comparison** [index.html:4263–4265](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L4263-L4265) includes “Some M are S” as option 3 before shuffling. The restriction to conclusions between the extremes is clear in the instruction at 3886–3887 and implemented in [ars-engine.js:320–337](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L320-L337).
- **Smallest correction** Ask “Which conclusion connects S and P?” or “What follows syllogistically?”
- **Found in** lesson book, course. **Weight** ambiguous question. **Confidence** likely.

### 60. Occupancy and residence at the mill · C1i

- **Where** XXIII levels IV–V, [ars-engine.js:4554](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4554), 4569–77 (internal set 22)
- **Current wording** “Nobody lives in the old mill now.”
- **Reason and evidence** This leaves open whether a nonresident is inside. One hungry visitor suffices to reverse the keyed false answer to “Some person in the old mill is hungry” in 22/5/160. With no visitors, the key follows.
- **Smallest correction** Say “Nobody is in the old mill now.”
- **Found in** course. **Weight** ambiguous question. **Confidence** sure.

### 61. Lifting the piano collectively or in turn · C1j

- **Where** adv-supp review round 2 card 5, [ars-reviews.js:255](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L255)
- **Current wording** “All the students lifted the piano”
- **Reason and evidence** Collective and distributive readings are possible. Each student could have lifted it in turn. The reason “No single student lifted the piano” adds an unstated fact. Options 1 and 4 before shuffling fit different readings.
- **Smallest correction** Add “together” to the first proposition.
- **Found in** course. **Weight** ambiguous question. **Confidence** sure.

### 62. A legitimate weaker converse is rejected · C2h

- **Where** VII typed converse. [index.html:3808–3809](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3808-L3809),5687, [ars-engine.js:1202–1205](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1202-L1205),1342–1346,6302–6307
- **Current wording** “Give the converse of”
- **Reason and evidence** No T are D gives both No D are T simply and Some D are not T by limitation. The lesson expressly allows E to convert accidentally. Simple conversion followed by subalternation proves the latter. See [John of St. Thomas, Wade II.19, pp. 85–86](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=103). All 233 submitted weaker converses of E were rejected.
- **Smallest correction** Ask for the simple converse when available, or allow either answer for E.
- **Found in** course. **Weight** ambiguous question. **Confidence** sure.

### 63. The cow may have no horns · C2k

- **Where** internal set 23, [ars-engine.js:4851–4856](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4851-L4856),4862–4876
- **Current wording** “Only the cow has horns”
- **Reason and evidence** In a yard with a duck, hen, cat and cow, “true” is keyed. The question leaves out whether this cow has horns. [UC Davis, Veterinary Genetics Laboratory, Polled vs. Horned, phenotype](https://vgl.ucdavis.edu/test/polled-vs-horned) describes naturally hornless cattle. In 21 draws the selected feature was horns and a cow was present. The table assigns horns to this cow. Other attributes such as swimming or laying eggs also depend on the particular animals.
- **Smallest correction** Give the relevant facts for the four animals, or specify the feature table as a supposition for the exercise.
- **Found in** course. **Weight** ambiguous question. **Confidence** sure.

### 64. Camestres changes which premise is minor · C3g

- **Where** Exercise XXV (internal set 24), levels IV–V, [ars-engine.js:4923](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4923), 4930, 4976–4987. Compare [ars-advanced.js:1095–1096](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1095-L1096) and [ars-reviews.js:412](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L412).
- **Current wording** “Transpose the premises, then convert the minor and the conclusion simply.”
- **Reason and evidence** The original minor E becomes the major of Celarent. The new minor is A, which cannot convert simply. With A(P,M) and E(S,M), convert E(S,M) to E(M,S), place that first, then A(P,M), then convert E(P,S) back to E(S,P). The deck's worked example is sound.
- **Smallest correction** Say “Convert the original minor simply, transpose the premises, then convert the conclusion simply.”
- **Found in** course. **Weight** ambiguous question. **Confidence** sure.

### 65. What is necessary of the sum · C2i

- **Where** VIII, [ars-engine.js:1921–1922](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1921-L1922),1931–1932. Compare [ars-engine.js:4679](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4679).
- **Current wording** “Two and three are necessarily five”
- **Reason and evidence** The key “composite only” distributes the predicate to two and three separately. The lesson’s modal test asks whether necessity belongs to the subject itself. With the subject held fixed as the sum, the sum is necessarily five. The same bank treats that sum as one subject in set 23. [Aristotle, Sophistical Elenchi 4, 166a, Owen, division example](https://en.wikisource.org/wiki/The_Sophistical_Elenchi) does split the numeral phrase, without a modal. Compare [John of St. Thomas, Wade II.20, pp. 88–89](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=105) on the subject’s own potency. 78 draws.
- **Smallest correction** Reserve the numeral example for division of a joined term. Use a single subject, as in the existing seated-man example, for this modal exercise.
- **Found in** course. **Weight** ambiguous question. **Confidence** likely.

### 66. Two readings of a disjunctive predicate · C2j

- **Where** internal set 23, [ars-engine.js:4647](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4647),4649,4684,4702–4711
- **Current wording** “The prisoner is either guilty or innocent”
- **Reason and evidence** The keyed disjunction can also be read as one subject with a disjunct predicate under the stated rule at line 4616. Compare “Every number is either even or odd” keyed simple. The prisoner appeared 28 times. Three of those offered “Simple (categorical)” explicitly. The singular permits an equivalent expansion, but the question asks for form.
- **Smallest correction** Write “Either the prisoner is guilty or the prisoner is innocent.”
- **Found in** course. **Weight** ambiguous question. **Confidence** likely.

### 67. Whether the number system includes zero · C4j

- **Where** supplementary set 25, [ars-engine.js:810–824](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L810-L824), 5343 and [index.html:3938](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3938)
- **Current wording** “Every number is either positive or negative”
- **Reason and evidence** The objection turns on zero. The classical arithmetic used earlier begins with two. Zero is an excellent counterexample for integers, but a reader who continues with the stated Euclidean sense gets no omitted case.
- **Smallest correction** Use “integer” in both places in this dilemma.
- **Found in** course. **Weight** ambiguous question. **Confidence** likely.

## Small slips

### 68. The raven example needs a stipulation · F09

- **Where** L12 pp. 29–30, 44 Q3 and p. 148, W I.1 and I.15 pp. 1, 4, 129–130
- **Current wording** “Every raven is black”
- **Reason and evidence** This is a traditional illustration, [Isagoge V.2–3](https://la.wikisource.org/wiki/Isagoge). As an unrestricted assertion it fails. The [U.S. Fish and Wildlife Service documents a white raven](https://www.fws.gov/story/white-raven-corvus-considered). In W I.15 failure of conversion alone also fits a genus.
- **Course comparison** [index.html:3770](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3770), 3772, 3975–77 and [ars-engine.js:2867](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2867), 2973–76, 3033–36 use the unrestricted raven example.
- **Smallest correction** Prefix “In Porphyry’s example, assume ...” In I.15 add that blackness is nonessential and stipulated to stay.
- **Found in** lesson book, workbook, course. **Weight** small slip. **Confidence** sure.

### 69. The premises of the planets example · F10

- **Where** L3.2 pp. 6, 15
- **Current wording** “the argument is certain”
- **Reason and evidence** The reconstruction follows [Posterior Analytics I.13](https://classics.mit.edu/Aristotle/posterior.1.i.html). The empirical premise fails in some atmospheric conditions, as the [Astronomical League’s observing sheet](https://www.astroleague.org/wp-content/uploads/2024/12/Twinkle-Planet.pdf) explains.
- **Course comparison** [index.html:3247–50](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3247-L3250) calls the planet argument certain. See also [ars-engine.js:5401–02](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L5401-L5402). The historical setting is clearer at [ars-advanced.js:1604–05](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1604-L1605), 2230–31 and [recitation-quick.js:1394](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L1394).
- **Smallest correction** Introduce as Aristotle’s example with its premises granted. Keep (a).
- **Found in** lesson book, course. **Weight** small slip. **Confidence** sure.

### 70. Two divisions miss members · F11

- **Where** L15 p. 36 and outline p. 150, W III.1 p. 9
- **Current wording** “musical instruments into strings, winds, and percussion”
- **Reason and evidence** An electronic theremin fits none of the three, as illustrated by its [operating principle](https://www.smithsonianmag.com/smart-news/theremin-100-years-anniversary-instrument-music-history-180976437/). Lesson 15’s red/green example similarly omits yellow apples and admits mixed colors. These are examples of kinds of division, but both would fail the immediately following rules.
- **Course comparison** [index.html:3789](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3789) and [ars-engine.js:2648–51](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2648-L2651), 2720 include the incomplete instrument and apple divisions.
- **Smallest correction** Use rectilinear triangles divided by angle. Divide a given lot of apples by whether each bears a sticker.
- **Found in** lesson book, workbook, course. **Weight** small slip. **Confidence** sure.

### 71. Bees, saws and magnets as definitions · F12

- **Where** L16 pp. 38–40, 46 Q2–3
- **Current wording** “the bee is the insect that makes honey”
- **Reason and evidence** [Solitary bees](https://www.rochester.edu/newscenter/why-are-bees-important-honeybees-solitary-bees-wasps-715102/) do not make honey. Likewise the saw definition excludes metal-cutting saws and “the stone that draws iron” excludes manufactured magnets. The assigned kinds are right. These are defective examples under the lesson's own convertibility rule.
- **Course comparison** [index.html:3797](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3797), 4066–71 and [ars-engine.js:2317–18](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2317-L2318), 2334 use the bee, magnet and wood saw.
- **Smallest correction** Use “Man is the animal that can laugh” alone. Narrow the two other subjects to wood saw and lodestone.
- **Found in** lesson book, course. **Weight** small slip. **Confidence** sure.

### 72. A nearer kind for square number · F13

- **Where** W IV.10 pp. 15, 135
- **Current wording** “giving the nearest kind (number)”
- **Reason and evidence** The reference to [Euclid VII, def. 18](https://mathcs.clarku.edu/~djoyce/java/elements/bookVII/bookVII.html) is accurate. But def. 16 supplies an intermediate kind, plane number. All squares are plane, 6 is plane without being square, and 5 is neither. [Topics VI.5](https://classics.mit.edu/Aristotle/topics.6.vi.html) permits a higher genus with the intervening differences supplied.
- **Course comparison** [ars-engine.js:2311](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2311) identifies number as the nearest kind of square number.
- **Smallest correction** Keep (a) and the reference. Say the two equal factors supply both the intervening and the distinctive notes.
- **Found in** workbook, course. **Weight** small slip. **Confidence** sure.

### 73. The smallest pen dot still has parts · F14

- **Where** W IV.20 pp. 16, 136
- **Current wording** “Each of the other three adds a restriction”
- **Reason and evidence** A pen dot is extended. Even the smallest one fails [Euclid I, def. 1](https://mathcs.clarku.edu/~djoyce/java/elements/bookI/bookI.html), so (c) substitutes a mark for a point. This differs from merely omitting some points.
- **Course comparison** [ars-engine.js:2202](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2202), 2251–52, 2276, 2284 treats a pen dot as merely a narrower mathematical point.
- **Smallest correction** Keep (d). Explain (c) separately or replace it with an actually narrower account.
- **Found in** workbook, course. **Weight** small slip. **Confidence** sure.

### 74. Simple conversion and conversion by limitation · J03

- **Where** L 61, Lesson 24 and outline L 156, W 22 before VI, L 74 Lesson 19 answer 5, L 76 Lesson 24 answer 2, L 117 Lesson 36 answer 6
- **Current wording** “A and O do not convert”, “neither the contrary nor the converse follows”, “All C are B” called “the converse”
- **Reason and evidence** L 67 and 77 use “the converse” of A for the valid I. The other pages use it for a simple interchange that would keep A. [John of St. Thomas, Wade, II.19, pp. 85–87](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=103). If S consists of one of two P, A(S,P) gives I(P,S) while A(P,S) fails.
- **Course comparison** [index.html:2686](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L2686),3599,3859,4180,4300 and [ars-engine.js:722](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L722) omit “simply” or call an attempted simple interchange “the converse”. Compare the correct [index.html:4104–4106](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L4104-L4106),4163. The advanced course supplies the term “reciprocal” at [ars-advanced.js:569](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L569),674–680.
- **Smallest correction** Use “do not convert simply” and “the simple converse” or “the attempted simple converse” throughout these places, as already on L 75, Lesson 23 answer 2.
- **Found in** lesson book, workbook, course. **Weight** small slip. **Confidence** sure.

### 75. What × and a blank region assert · J04

- **Where** L 57, Lesson 22, L 75 answers 1 and 3, L 155 brief and full outlines, W 22 opening legend
- **Current wording** “an × says that at least one thing is there”, “occupied would need an ×”
- **Reason and evidence** The legend and brief answer make the I convention unconditional. The diagram for O on L 58 and W 22 marks a region even with an empty subject, as the adjacent prose correctly says. Further, the traditional A on L 59–60 can require an occupied overlap even if its optional ⊗ is omitted. With S empty, O is true but its marked area contains nothing. With S = P = {a}, A is true and the overlap has an instance even in the shading-only drawing.
- **Course comparison** [index.html:2623](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L2623),4145,4152 and [ars-engine.js:730–731](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L730-L731) still treat × as asserting existence indiscriminately. The exercise legend at [ars-engine.js:499–500](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L499-L500), the O feedback at 703 and the lesson at [index.html:3854](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3854) distinguish the conventional O mark.
- **Smallest correction** “An × asserts existence for I and only locates the region for O.” For answer 3 say “No separate mark is made there” and restrict the question to what the blank itself directly records.
- **Found in** lesson book, workbook, course. **Weight** small slip. **Confidence** sure.

### 76. Newly struck and worn coins do not exhaust the class · J06

- **Where** W 37, Review of Section One, 11, key W 143
- **Current wording** “Coins into the newly struck and the worn”, explained by “what handling has done to them”
- **Reason and evidence** The intended kind is accidental, but the example changes from age to wear. An old uncirculated coin may fall under neither member. [John of St. Thomas, Wade, II.4, pp. 49–51](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=66), conditions for a good division, second condition. Also L 36.
- **Course comparison** [ars-engine.js:2697](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2697) repeats both the coin pair and the reference to handling.
- **Smallest correction** Use “worn and unworn” in the item and key. Retain (a).
- **Found in** workbook, course. **Weight** small slip. **Confidence** sure.

### 77. Denial can express necessity · J07

- **Where** L 71, Lesson 27, Study Check 2 and answer L 77
- **Current wording** “a denial cannot come to ‘necessary.’”
- **Reason and evidence** (b) is right for the stated denial of necessity. The generalization about denials is false. Deny the possibility of the negated dictum. “Not possible that not p” means that p is necessary, exactly as on L 70 and W 31 and 34, Exercise VIII 3 and 17, keys W 141–142. See [Aristotle, *On Interpretation* 13](https://classics.mit.edu/Aristotle/interpretation.2.2.html).
- **Course comparison** [index.html:4123–4125](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L4123-L4125) repeats the unrestricted “a denial cannot come to ‘necessary.’” Compare the correct double negative at [ars-advanced.js:772–775](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L772-L775).
- **Smallest correction** Replace “a denial” with “this denial of necessity”.
- **Found in** lesson book, course. **Weight** small slip. **Confidence** sure.

### 78. The power of laughter and its exercise · P15

- **Where** W XX.19 pp. 93, 162
- **Current wording** “Whatever laughs is a man”
- **Reason and evidence** The forward move can work on the premise given. The key also invokes absence of the property. A sleeping person need not be laughing. [Porphyry, Isagoge IV p. 623](https://www.tertullian.org/fathers/porphyry_isagogue_02_translation.htm) explicitly distinguishes natural capacity from present exercise.
- **Course comparison** [ars-engine.js:3924–3925](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3924-L3925), 3975. The full maxim includes absence, though the inference in the question uses presence alone.
- **Smallest correction** Use “capable of laughter by nature” throughout and stipulate that this converts with man.
- **Found in** workbook, course. **Weight** small slip. **Confidence** sure.

### 79. Which series of movers the argument excludes · P16

- **Where** W XXI.9 pp. 103, 167
- **Current wording** “There cannot be an infinite series of movers”
- **Reason and evidence** The relevant dependence in the [First Way, ST I.2.3](https://www.newadvent.org/summa/1002.htm) is illustrated by the staff and hand. [I.46.2 ad 7](https://www.newadvent.org/summa/1046.htm) expressly distinguishes an accidentally ordered sequence.
- **Course comparison** [ars-engine.js:3400–3403](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3400-L3403). The unstated premise has the same unrestricted scope.
- **Smallest correction** Keep (d). Insert “essentially ordered” before “series.” State the observed instance of motion to reproduce the opening of the proof.
- **Found in** workbook, course. **Weight** small slip. **Confidence** sure.

### 80. What one person can carry simultaneously · P17

- **Where** W XXII.14 pp. 119, 173
- **Current wording** “taken together ... they cannot”
- **Reason and evidence** A person can carry several pebbles at once. Separate ability does not entail joint ability or its impossibility. [De fallaciis 8](https://www.corpusthomisticum.org/dp3.html) distinguishes the two constructions.
- **Course comparison** [ars-engine.js:3652–3653](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3652-L3653) and [ars-reviews.js:568](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L568). The review specifies simultaneous lifting but still claims it is false of the group without specifying weights.
- **Smallest correction** Specify three stones each at the carrier’s limit and ask about all three together.
- **Found in** workbook, course. **Weight** small slip. **Confidence** sure.

### 81. The historical premise about milk · P18

- **Where** L45 pp. 131–133 Q4, outline p. 171
- **Current wording** “Whoever has milk has given birth”
- **Reason and evidence** [Rhetoric I.2, 1357b](https://classics.mit.edu/Aristotle/rhetoric.1.i.html) really uses the sign. As an unrestricted empirical premise it has exceptions. [Mayo Clinic, Galactorrhea, Overview](https://www.mayoclinic.org/diseases-conditions/galactorrhea/symptoms-causes/syc-20350431) describes cases without prior childbirth.
- **Course comparison** [index.html:3945](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3945), 4443, [ars-engine.js:3376–3379](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3376-L3379), 5410. The attribution to Aristotle is genuine. [Prior Analytics II.27, Jenkinson](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_II) uses pregnancy, while the childbirth example is in the Rhetoric. Keep those outcomes distinct in the references.
- **Smallest correction** Introduce the inference as necessary on Aristotle’s assumption. Keep (c) as the required premise.
- **Found in** lesson book, course. **Weight** small slip. **Confidence** sure.

### 82. Incomplete divisions in examples of kinds · C1l

- **Where** III examples, [ars-engine.js:2667](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2667), 2694, 2698–2699. Also W Review 3, III.5, pp. 79, 158, noticed in Part Two.
- **Current wording** “Cups into the full and the empty” In W, “Roads into the dry and the muddy.”
- **Reason and evidence** A half-full cup fits neither. Parallel omissions include a nongrass herb, a wet paved road (W III.5 in Review 3) and a passenger in a carriage. Classification questions can still have the intended key. See J06 separately for coins.
- **Smallest correction** Use full or not full, dry or not dry, and so on.
- **Found in** workbook, course. **Weight** small slip. **Confidence** sure.

### 83. The negative follows the verb in the example · C2n

- **Where** Lesson book L 56, Lesson 21 and course [index.html:3835](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3835), [ars-engine.js:5877](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L5877),5880,5886,5889. Newly noticed in Part Two.
- **Current wording** “before the verb”
- **Reason and evidence** In the very example “Every man is not just” the negative follows the verb “is”. The position relative to the subject, which the rule uses, is correctly stated at [index.html:3810](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3810) and L 67. The intended E reading stands.
- **Smallest correction** Replace “before the verb” with “after the subject, negating the copula”.
- **Found in** lesson book, course. **Weight** small slip. **Confidence** sure.

### 84. Two exceptions disappear from the brief outline · T6

- **Where** L 161 brief outline for Lesson 32 #3 and 162 full outline #4. Compare L 88 and full outline #7. W 39, 42 refer to the exceptions on W 22.
- **Current wording** “the existence comes from an affirmative premise.”
- **Reason and evidence** This is unqualified in the brief outline. In Camestros and Camenos the relevant subject of O need not exist. Let P and M contain the same single object and S be empty. All P are M and no S are M, or no M are S, are true. O(S,P) is true by the prescribed reading. No S exists for the circled mark. The book explains its extra drawing convention correctly two pages after the first example and in the longer outline. The workbook explicitly points to this exception.
- **Course comparison** [index.html:3866–3868](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3866-L3868) supplies the exceptions. The on-screen key at 5680 and [ars-engine.js:499](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L499), 6358–6361 omit them even on the two affected forms. [ars-engine.js:505–517](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L505-L517), 790, 794 distinguishes them in feedback.
- **Smallest correction** Insert “except in Camestros and Camenos, where the diagram assumes it.” Keep both moods and all drawings.
- **Found in** lesson book, course. **Weight** small slip. **Confidence** sure.

### 85. What multiple marks would assert · T7

- **Where** L 115, Lesson 32 #1 explanation, question on 89.
- **Current wording** “A mark on a line or in several cells says less than the premises say.”
- **Reason and evidence** Choice (c) places an × in *every* cell of the region. For I that puts something even in the shaded cell. In the Darii example on L 86, two crosses would place an S which is M outside P despite “All M are P.” That contradicts the shading. The keyed letter (b) is right.
- **Course comparison** [index.html:4193–4195](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L4193-L4195) repeats the explanation about several cells. A genuine alternative is marked “×?” separately at 5992–5993.
- **Smallest correction** “A mark on a line leaves its position undecided. Marking every cell includes a cell already ruled out.”
- **Found in** lesson book, course. **Weight** small slip. **Confidence** sure.

### 86. Page headings name earlier material · T8

- **Where** W 9, 13, 17, 23, 31, 39, 45, 47, 49, 59, 65, 75, 79, 87, 101, 115 and 121. Compare L 85, 92, 95, 98 and 108 where two lessons share a page.
- **Current wording** W 39 reads “Review of Section One” above Section Three, Exercise IX. W 45 reads “Diagramming Syllogisms” above Exercise X. W 47, 49, 59, 65 name X, XI, XV, XVII respectively.
- **Reason and evidence** The six quoted pages start IX, X, XI, XII, XVI and XVIII. The lesson pages change topic partway down the page so those running heads can legitimately name the outgoing lesson. The other eleven workbook pages likewise name an earlier exercise or review in the running head.
- **Course comparison** Running heads only. The course sequence in [index.html:2886](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L2886), 3649 and 5610–5624 is correct. The internal set numbers are one lower for IX–XVIII.
- **Smallest correction** Use the incoming exercise on the single-exercise workbook pages. No change proposed for shared lesson pages.
- **Found in** workbook. **Weight** small slip. **Confidence** sure.

### 87. When shading still leaves two open cells · J05

- **Where** L 62, Lesson 24, L 76 answer 3, both outlines on L 156, W 22, two premises, step 3
- **Current wording** “the one cell of its region that the shading leaves open”
- **Reason and evidence** This works for the selected diagrams but is not guaranteed for a universal and a particular on three circles. All P are M shades P outside M. Some S are M still has two candidate cells, inside and outside P. A single forced placement adds a claim.
- **Course comparison** [index.html:3860](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3860),4183–4185,4193–4195,5371 and [ars-engine.js:805](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L805) say one cell remains. The pair generator at [ars-engine.js:742–755](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L742-L755) expressly discards ambiguous pairs. In the workshop choose “All P are M” and “Some S are M” at [index.html:5385](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5385),5388. The second instruction can still report two open cells despite the first.
- **Smallest correction** Preface the instruction with “In the pairs chosen for this exercise”.
- **Found in** lesson book, workbook, course. **Weight** small slip. **Confidence** likely.

### 88. The time needed for a cold to clear · P19

- **Where** W XXI.16 pp. 104, 167
- **Current wording** “colds pass of themselves within the week”
- **Reason and evidence** The refutation needs only a possible independent recovery. [CDC, About Common Cold, Overview](https://www.cdc.gov/common-cold/about/index.html) says usually. [NHS, Common cold, opening](https://www.nhs.uk/conditions/common-cold/) allows one to two weeks.
- **Course comparison** [ars-engine.js:3460–3463](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3460-L3463). The alternative cause need only be possible.
- **Smallest correction** Say “a cold can clear up on its own within a week.”
- **Found in** workbook, course. **Weight** small slip. **Confidence** likely.

### 89. Two explanations of thunder · C1m

- **Where** adv-defdiv card 8, [ars-advanced.js:400–03](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L400-L403) vs [ars-engine.js:2164](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2164), 2333 and W IV.1, 9, 10 pp. 13–15
- **Current wording** “caused by fire being quenched”
- **Reason and evidence** Faithful to [Posterior Analytics II.8, 10](https://classics.mit.edu/Aristotle/posterior.2.ii.html) as a historical example. Calling it the real cause without that context conflicts with the elementary lightning example and [the physical explanation](https://www.weather.gov/safety/lightning-science-thunder).
- **Smallest correction** Prefix “In Aristotle’s example, suppose …”
- **Found in** course. **Weight** small slip. **Confidence** sure.

### 90. Two study questions are never offered · C1n

- **Where** First Act card 5 and adv-supp card 3, [index.html:3429–3454](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3429-L3454), 4533–36, 4934 and [ars-advanced.js:463–80](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L463-L480), 1882–83
- **Current wording** “Which of these is a syncategorematic term?” and “Horse is a sentient animal”
- **Reason and evidence** The sixth of six forms and fourth of four are discarded by five- and three-form caps respectively. The second also offers “Personally, for each man” about a horse. Neither reaches ordinary study.
- **Smallest correction** Preserve and iterate all question forms. Change “man” to “horse” in the distractor.
- **Found in** course. **Weight** small slip. **Confidence** sure.

### 91. Advice on reversed terms and missing complements · C2l

- **Where** VII correction hints. [ars-engine.js:1385–1386](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1385-L1386),1395–1399, [index.html:5815](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5815), [teacher-runner.js:433](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/teacher-runner.js#L433)
- **Current wording** “That is the converse”, “The complements are right”
- **Reason and evidence** For the contrapositive of Some C are not W, enter Some W are not C. The hint calls this a converse even though O has none. This happened for all 111 O inputs and a reversed O was also called the converse of A 102 times. “All non-C are W” has only one complement but gets the second hint. That test failed on all 228 non-null contrapositions.
- **Smallest correction** Identify the actual form and both signed terms before naming the operation or praising complements.
- **Found in** course. **Weight** small slip. **Confidence** sure.

### 92. Which intermediate affirmative fails · C2m

- **Where** VII, [ars-engine.js:1210–1213](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1210-L1213),1231, [index.html:5800](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5800), [teacher-runner.js:418](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/teacher-runner.js#L418). See also J02.
- **Current wording** “would end in an affirmative”
- **Reason and evidence** In all 169 empty-subject contraposition prompts the note cites Some non-P are S as the end. This is the intermediate I. The last obversion would give O, Some non-P are not non-S. Empty S blocks the first affirmative step. The “none” key is right.
- **Smallest correction** “Would require an affirmative along the way” covers obversion and contraposition.
- **Found in** course. **Weight** small slip. **Confidence** sure.

### 93. The attempted conversion concerns O · C4f

- **Where** XX, [ars-engine.js:4115–4116](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4115-L4116), 4159
- **Current wording** “since a universal affirmative does not convert simply”
- **Reason and evidence** The attempted inference actually converts O, from some rectangles not being squares to some square not being a rectangle. One square and one oblong make the premise true and conclusion false. An indirect argument using the thesis would be possible, but this sentence misidentifies the form being interchanged.
- **Smallest correction** Retain the response. Explain that a particular negative does not convert.
- **Found in** course. **Weight** small slip. **Confidence** sure.

### 94. The gate’s material is missing · C4l

- **Where** XX, [ars-engine.js:3981](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3981), 4022–4044
- **Current wording** “This gate has stood in damp air for years”
- **Reason and evidence** The causal premise concerns iron. A wooden gate meets the second premise with no iron part to rust. The place from cause remains recognizable. Compare the explicit “iron gate” in [ars-reviews.js:130](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L130).
- **Smallest correction** Insert “iron” before “gate.”
- **Found in** course. **Weight** small slip. **Confidence** sure.

### 95. A diagram caption contradicts the modal verdict · C3h

- **Where** XVII, two contingent premises in figure II. [index.html:6266–6273](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L6266-L6273), 5974–5982. [ars-engine.js:1995–1998](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1995-L1998).
- **Current wording** “Nothing follows” followed by “The diagram of the premises already contains the conclusion” or the parallel ⊗ caption.
- **Reason and evidence** The handler sends the underlying plain form to the diagram even when the modal test has just failed. At 16/3/2, Cesaro is valid as a plain form. [Prior Analytics I.17, 36b26–34, 37b12–18](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_I) rules out the inference from two contingent premises here. The scored answer is correct.
- **Smallest correction** Suppress this diagram for the exception or label it “Plain form only. This diagram does not establish a modal conclusion.”
- **Found in** course. **Weight** small slip. **Confidence** sure.

### 96. Tall compared with what · C1k

- **Where** adv-cat card 4, [ars-advanced.js:210–13](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L210-L213)
- **Current wording** “tall tree … a quantity and a substance”
- **Reason and evidence** Height is a quantity, but “tall” normally invokes a standard. Compare the large grain and small mountain at [Categories 6](https://classics.mit.edu/Aristotle/categories.1.1.html), where the determination is relative.
- **Smallest correction** Say “a tree thirty feet high.”
- **Found in** course. **Weight** small slip. **Confidence** likely.

## Teaching differences

The comparison under each finding records the parallel wording or its absence. The following are the material differences when the book and course are read as wholes. The two print-only findings are F08 and T8. The second concerns factual labels used to find exercises.

| Topic | What differs |
|---|---|
| Definition, division and the predicables | W IV.5 omits the displayed rule (F08). The course adds a requirement about the nearest level in division ([ars-advanced.js:288](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L288), [ars-reviews.js:221](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L221), compare L 36) and four senses of property ([ars-advanced.js:21–22](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L21-L22)) alongside the strict sense used in practice. The different causal accounts of thunder are at C1m. |
| Supposition and singulars | The advanced treatment distinguishes kinds of supposition and expository arguments. Compare C1d and T11. Singular opposition is explicit at [ars-advanced.js:557–558](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L557-L558), 590–601, [recitation-quick.js:718](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L718) and [ars-reviews.js:274](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L274), 285. L 49, 53, 55, 67 restrict the practical assimilation of singulars to the syllogism. |
| Conversion and opposition | L 68 gives the existence restriction. The independent workshop omits it (C2c), while [ars-advanced.js:565–566](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L565-L566) explicitly considers empty complements and 569, 674–680 supplies “reciprocal” for the attempted interchange of A. The grader refuses the weaker E converse taught at [index.html:3808–3809](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3808-L3809). See J02, J03 and C2h. |
| Diagrams | L 58–63 and W 22–27 distinguish the O convention in the worked material. The live legends and two prompts in feedback can contradict it (J04, T6, C3c). The book contains no corresponding mirrored answer for the contrapositive or interactive readout on an empty subject (C2a, C3f). |
| Figures, reduction and modes | L 90–91 uses four figures. The advanced course relates them to the indirect first and distinguishes the counts of moods (T12). It allows a prior change of quality in contingent propositions and distinguishes a one-sided result in figure I at [ars-advanced.js:1219–1221](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1219-L1221), 1297–1304. The shorter rules and generated questions can miss this (T1, T13). The contradiction over modal quality occurs between course recitations (C2f). |
| Matter and abbreviated syllogisms | W 112 and the ordinary-knowledge standard at [index.html:3938](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3938) ask whether premises are true. The course settles this with incomplete examples and sometimes checks just one premise (P01, C4a–c). L 130 and [index.html:3942](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3942) allow the conclusion to go unspoken. The rehearsal rule at [ars-engine.js:3366](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3366) restricts itself to missing premises, which is appropriate for that exercise alone. |
| Dialectic and fallacies | The advanced examples of several questions at [ars-advanced.js:1747](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1747), 2270 are more general than L 136. Compare P02 and P05. The short account and the advanced lesson both retain the qualification “chiefly” for non-cause (P04). |
| Review material | The printed reviews are cumulative practice. The three rounds in ars-reviews.js are banks of lesson questions. The course also offers five supplementary sets. Their additional claims are identified separately in the findings. |

No further contradictory teaching was established between a matching elementary chapter and its course lesson. An advanced qualification can resolve an apparent disagreement without repairing the elementary wording.

## Source differences

These comparisons concern the scope of a term or rule. They are separate from the numbered corrections. A narrower classroom convention may be entirely serviceable.

- **L2.3, pp. 3–4, 14–15, 141.** “Why does the tradition not call logic ‘the art of thinking’?” The translation of [ST II–II q. 2 a. 1 corpus](https://www.corpusthomisticum.org/sth3001.html) is fair for the narrower sense. The preceding sentence also admits a broader sense covering any actual intellectual consideration. [Maritain p. 168](https://www.scribd.com/document/434908934/An-Introduction-to-Logic) actually says “all logic that is really an art of thinking” and §84 p. 222 explains it as teaching us to think. Restrict the stem to the special sense adopted in the lesson. The disagreement concerns terminology.
- **L10.1–2, pp. 23–24, 42 and 146.** “The copula is not a term” is correct if *term* means a syllogistic extreme. [John of St. Thomas, Wade I.1 pp. 29–30](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=46) calls this restricted and defines term broadly as “A sign from which a simple proposition is made.” His I.3 p. 35 includes modifying expressions. [Maritain pp. 51–52](https://www.scribd.com/document/434908934/An-Introduction-to-Logic) explicitly treats the verb among enunciative terms. Say the copula is neither extreme in this example.
- **L15 p. 36, p. 150 and W III.12 p. 11.** “Whatever its kind” overstates the scope of literal nonoverlap. [John of St. Thomas II.4 p. 49](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=66) requires “some opposition, at least formal” and gives virtuous, useful and pleasant goods. [ST I q. 5 a. 6 ad 2](https://www.corpusthomisticum.org/sth1003.html) explains “non est per oppositas res, sed per oppositas rationes.” Use “in the same respect and under the selected basis.” This need not change the elementary exercise answers.

Compare [index.html:3166–3167](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3166-L3167), 3223–3226, 3434–3437, 3791 and [ars-engine.js:2598](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2598), 2747–2750. The three qualifications apply there too.

- L 53 and 67 and outlines 153 and 157 state the change of both quantity and quality for contradictories. This is exact for the four quantified forms under discussion. The singular treatment on L 49 and 55 is expressly for syllogisms. It should not be carried over to opposition. [Aristotle, *On Interpretation* 7, Edghill](https://classics.mit.edu/Aristotle/interpretation.1.1.html) uses Socrates and his denial, and Wade II.16 p. 80 adds the case of two singulars to the universal and particular pair. “For the four quantified forms” makes the boundary clear. No different keyed answer follows.
- L 68 explicitly conditions contraposition. Wade II.19 pp. 86–87 and [Maritain §67(5) and note, p. 165](https://www.scribd.com/document/434908934/An-Introduction-to-Logic) state it in general with inhabited examples. Neither passage supplies a counterexample to the author’s qualification. Buridan I, q. 12 gives direct reasons for it. Maritain p. 227 distinguishes actual existence in contingent matter from the relation expressed in necessary matter, consistent with the qualification on L 51. I found no reason here to drop the stipulated square or change O.
- W 37, Review 9(a), key W 143, treats “Statements into the true and the false” as a sound division. [John of St. Thomas, Wade II.7, p. 55, opening paragraph](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=72), explicitly declines that division in the strict sense because the same enunciation can admit either truth value. A statement understood as a particular assertion fixed to one time and respect avoids the objection. Clarify “statements taken at a fixed time and in a fixed respect” if that is intended. This is a difference of scope, not a second certain wrong option. Also W 121, Review 6, III.5–6 and [ars-engine.js:2531](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2531), 2614–2637. The checker saw this last example 39 times.

### Scope of necessary consequence · T9

- **Where** L 78–79, Lesson 28 #2, answer 114 and outline 159. Compare Lesson 30 #6, pp. 83, 115.
- **Current wording** “In reasoning ... must of necessity be granted.”
- **Reason and evidence** This is [Aristotle's definition of syllogism, Prior Analytics I.1, 24b18–22](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_I). It goes too far if read of all reasoning. [St. Thomas, Expositio Posteriorum I, lect. 1, nn. 4–6, especially 79470](https://www.corpusthomisticum.org/cpa1.html) includes a rational process lacking necessity. [Maritain, Choquette translation, §97 pp. 271–273 and §98 pp. 277–278](https://pdfcoffee.com/an-introduction-to-logic-pdf-free.html) distinguishes formal inductive inference from the degree of certainty of an inductive proof. He expressly says the induction “authorizes rather than necessitates” assent. This does not make “Only what is probable” the best answer in 30.6.
- **Course comparison** [index.html:3637](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3637), 3659–3662, [recitation-brief.js:32](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-brief.js#L32), [recitation-quick.js:266](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L266) and [recitation-sections.js:17](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L17) attach necessity to reasoning generally. [ars-advanced.js:1213](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1213) begins more precisely with a valid syllogism.
- **Smallest correction** Add “In valid syllogistic reasoning” to the necessity claim and 28.2. Distinguish the necessity of the consequence from necessity in the thing concluded.
- **Found in** lesson book, course. **Confidence** sure.

### A two-term consequence and material validity · T10

- **Where** L 78–79, Lesson 28 #6 and 114, 159. L 82, Lesson 30, and 160.
- **Current wording** “two terms alone give a single proposition” and “validity depends on form alone.”
- **Reason and evidence** [John of St. Thomas, Summulae III.1, Wade pp. 103–104](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=120) expressly contrasts material with formal validity. His example reasons from some man being rational to every man being rational in necessary matter, and denies the same force for white. This uses two terms. Also III.12, pp. 133–134 calls conversion a valid consequence while treating it as a property. Neither point makes conversion a new species of inference. Three terms remain essential to the simple categorical syllogism.
- **Course comparison** [index.html:3640](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3640), 3645, 3676–3679, 3713, [recitation-sections.js:17–18](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L17-L18) and [ars-reviews.js:135](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L135). The generated categorical test legitimately asks about formal validity.
- **Smallest correction** Restrict 28.6 to the simple categorical syllogism and use “formal validity” in 30. No change to the exercises that test only form.
- **Found in** lesson book, course. **Confidence** sure.

### Singular middle terms · T11

- **Where** L 90–92, Lessons 33–34, outlines 162–163. W 47, XI.4–5,10, answers 150–151.
- **Current wording** “counts as universal and its subject is distributed.”
- **Reason and evidence** [John of St. Thomas, Summulae III.8, Wade pp. 119–120](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=136) accepts XI.10's pattern while requiring the expository middle to be fully singular and used of the same individual. It “cannot be distributed nor universalized.” [Maritain, Choquette translation, p. 117](https://pdfcoffee.com/an-introduction-to-logic-pdf-free.html) permits the practical assimilation in an ordinary minor but warns against simple assimilation everywhere. His second-figure example identifies two singular subjects with Judas. A blind application of the ordinary affirmative-predicate rule would wrongly reject this identity case. No keyed letter changes for these three questions.
- **Course comparison** [index.html:3873](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3873). [ars-advanced.js:967–968](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L967-L968) distinguishes the expository syllogism. The shorter formulation at [recitation-quick.js:1015](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L1015) and [recitation-sections.js:50](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L50) can mislead about a singular major. The subject “this dog” differs from “dog” in [ars-advanced.js:1050–1053](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1050-L1053).
- **Smallest correction** Qualify the practical shortcut and add the same-individual proviso for an expository middle.
- **Found in** lesson book, workbook, course. **Confidence** sure.

### How the figures are numbered · T12

- **Where** L 90–91, Lesson 33, outline 162. W 43, IX.17 and answer 148.
- **Current wording** “in the fourth, P–M and M–S.”
- **Reason and evidence** The notation and the valid form are sound. [John of St. Thomas, Summulae III.5, Wade p. 111](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=128) says the fourth is “not admitted as distinct” and reduces it to indirect first after premise transposition. III.6–7 pp. 112–115 support the general rules, Darapti, Felapton and weakened conclusions.
- **Course comparison** [index.html:3873](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3873) uses four figures. [ars-advanced.js:958](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L958), 965–966, [recitation-sections.js:49–50](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L49-L50) and [ars-engine.js:4919](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L4919) distinguish the later reckoning from the indirect first figure and explain the 19/24 counts.
- **Smallest correction** Optional note that the book numbers the indirect arrangement separately. No validity change.
- **Found in** lesson book, workbook, course. **Confidence** sure.

### Probability, the enthymeme and virtue

- L43 p. 124, “among the wise to all of them or to the most eminent,” matches the abridged formula in [De fallaciis ch. 2](https://www.corpusthomisticum.org/dp3.html). [Topics I.1, 100b21–23](https://classics.mit.edu/Aristotle/topics.1.i.html) expressly includes the majority of the wise between those groups. Add “to most of them” if giving Aristotle’s enumeration. The outline on 169 gives the shorter generic description. It does not make the omission explicit.
- L45 p. 130 allows the conclusion as the omitted member. [Maritain §92 p. 249 and notes 2–3](https://www.scribd.com/document/434908934/An-Introduction-to-Logic) and John of St. Thomas in Wade II.5 pp. 51–52 describe a suppressed premise or an antecedent and consequent. [Oesterle, 2nd ed., pp. 219–221](https://www.scribd.com/document/807780833/Logic-the-Art-of-Defining-and-Reasoning) allows dropping the conclusion in abbreviated syllogisms and distinguishes the rhetorical use. The book declares both senses. No key change.
- “The theological virtues observe no mean” on L42 p. 121 works for the proper measure of such virtues. [ST I–II.64.4 corpus and replies](https://www.newadvent.org/summa/2064.htm) also treats their accidental mean relative to us. XIX.3 is defensible on the proper reading. Review 6 III.5–6 repeats the true/false division discussed under Judgment.

The parallel passages are [index.html:3949](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3949) and [ars-engine.js:3834](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3834), [index.html:3942–3945](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3942-L3945) and [ars-engine.js:3366](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3366), and [index.html:3938](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3938) with [ars-engine.js:863–893](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L863-L893) respectively. At 3834 the course explicitly attributes the shorter list to *De fallaciis*.

## Points for judgment

### Two senses of a problematic conclusion in the third figure · T13

- **Where** L 104, 106–107 and 167, Lessons 39–40.
- **Current wording** “one contingent and one plain, give a contingent conclusion.” The definition above it requires both alternatives possible.
- **Reason and evidence** [Aristotle I.20, 39a4–12, I.21, 39b7–24](https://en.wikisource.org/wiki/The_Works_of_Aristotle/Prior_Analytics/Book_I) does call these results problematic. But I.21 reduces the case of a plain negative major and contingent affirmative minor to figure I. There I.15, 33b25–32 and 34b19–35, expressly warns that a negative conclusion may assert only absence of necessity. This leaves open that the predicate necessarily fails to belong. Similarly I.22, 40a15–32, permits a plain negative as well when the major is necessary and the other premise contingent, a mixture left out of 40 but swept into 39's “either premise.” The scope of Aristotle’s term is the question. No printed XVII key turns on this point.
- **Course comparison** [index.html:3918](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3918), 3922, 3925. [ars-engine.js:1956–1982](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L1956-L1982), 1995–1998, 2057–2072 do not distinguish the two senses in figure III. [ars-advanced.js:1220–1221](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L1220-L1221), 1297–1304 and [recitation-sections.js:58](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L58) distinguish them for the first figure. The generator omits necessary/contingent mixtures. See C3a.
- **Smallest correction** Qualify “contingent” where reduction gives only “need not belong.” In Lesson 39 add “with the other plain or contingent” to its third-figure rule.
- **Found in** lesson book, course. **Confidence** likely.

[John of St. Thomas, Wade, II.21, p. 89](https://book.fwoar.co/Philosophy_Theology/02_Scholastic/John_of_St_Thomas/John_of_St_Thomas-Outlines_of_formal_logic-Ars_logica_summulae.pdf#page=106) expressly takes contingent in the broader sense for the square. Distinguish that usage from the course's definition in XVII. [St. Thomas, Expositio Posteriorum I, lect. 14, n. 5](https://www.corpusthomisticum.org/cpa1.html) and [Super Sent. I d. 38 q. 1 a. 5 ad 5](https://www.corpusthomisticum.org/snp1035.html) support the scope distinctions.

Seven third-figure Bocardo draws remain open in this comparison. They are identified below. I would keep the stated rule of I.9, along with Darapti, Felapton, Bramantip, Fesapo and the weakened moods. T4 disputes a claim of historical unanimity. No exercise should be changed simply to follow Theophrastus.

## Limits

The following **30 entries were not checked** on the standard used in Part One. They remain open for the author or an editor with access to the specific originals.

| Entries | What remains open |
|---:|---|
| 19 | Exact 1937 title page under *Formal Logic*. Three lists in Lessons 1–16, four in Lessons 17–27, eleven in Lessons 28–41 and one in Lesson 45. The same title and year appear at [index.html:2483](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L2483), 3158. |
| 1 | Lesson 2, Avicenna’s own discussion of rhetoric and poetry. The secondary account and dates were checked. |
| 4 | Lesson 5, priority of the Greeks worldwide, specific derivation from Plato and the sophists, the precise university bounds 1150–1500, and dating the displacement of this curriculum in schools. |
| 1 | Lesson 6, uniform use of the sequence across medieval teaching. The individual Latin names were located. |
| 2 | Lesson 27, L 70 and 158, the exact formulas *ab necesse ad posse valet consequentia* and *a posse ad necesse non valet consequentia*. The implications were checked. A variant with *a* for the first is in the Part One ledger. |
| 3 | The exact ornamental M block and external proof of both books’ copyright and initial publication claims. The historical imprint of the cited work was checked. |

[Notre Dame’s Maritain catalogue, pp. 5–6](https://maritain.nd.edu/assets/594342/library_catalogue_books_by_jacques_maritain.pdf) lists *An Introduction to Logic* in 1937 and *Formal Logic* in 1946. The Choquette title page inspected says *An Introduction to Logic*, Sheed & Ward, New York, 1937. [Open Library](https://openlibrary.org/books/OL32994108M/Formal_logic) and [the Stanford bibliography](https://plato.stanford.edu/entries/maritain/) also list a 1937 *Formal Logic*. The title is unresolved. Different accessible copies of Choquette supplied different portions of the text. The citations refer to pages read in the indicated copies. A putative title error is excluded from the findings.

**Limits of the witnesses.** The ledgers distinguish identity checks of general references from checks of words or doctrines. John of St. Thomas was read in Wade’s translation, not collated against the complete Latin *Ars Logica*. Extracts and translations are identified as such. These include the witnesses for Boethius, the Notre Dame glossary, the modern apparatus for disputation terms, the Buridan passage in Read’s paper for T4, and the citation of Buridan I.8.107 in the note linked at J02. The original fragments of Theophrastus, Hubien’s Buridan, and the full page of Read 2015 p. 93 were **not checked** directly. No finding depends on counting a translation as a verbatim Latin witness. An edition named in a ledger may have been used for only the cited passage.

**Other limits.** No survey of contemporary names for all fallacies or of what every expert would grant was attempted. The course-only historical references to St. Albert, Kilwardby’s original text, Minerd’s slides, Conway, the mnemonic’s transmission, Galen’s attribution and the missing Maritain reduction passage are **not checked** independently. The course bibliography did not enter the two-book citation count. I did not treat fanciful premises in tests of form as empirical claims.

**Follow-up to Part One, XXI.5.** The [Royal Meteorological Society, “Do high-flying swallows mean dry weather?”](https://www.rmets.org/metmatters/when-swallows-fly-high-weather-will-be-dry-are-birds-really-any-good-forecasting-weather) supports the connection with insect height. It discusses high thermals and lower pressure. It does not establish the particular “heavy air” mechanism at W 166 and [ars-engine.js:3435](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L3435). The question on W 102 asks for the premise assumed. Its answer (d) stands. The mechanism remains unverified.

**Scope of the computation.** The checker tests the supplied forms, all categorical mood and figure combinations, the allowed diagram patterns and fixed samples of generated questions. It does not prove every ordinary-language interpretation, possible combination of distractors, live sequence of questions or alternative proof. The engine was run locally and the lesson, grading, feedback and teacher code were read. There was no end-to-end browser test, teacher PDF export or visual inspection of every dynamically rendered screen. The printed diagrams were inspected visually.

## Counts

| Coverage | Lesson book | Workbook | Total |
|---|---:|---:|---:|
| PDF pages read | 184 | 184 | 368 |
| Lessons or exercises | 47 | 22 | |
| Study Checks or regular exercise questions | 249 | 440 | 689 |
| Cumulative review questions | 0 | 196 | 196 |
| **Questions answered** | **249** | **636** | **885** |

The six reviews contain 16, 24, 36, 38, 40 and 42 items. A diagram or chain counts as a single question. Every one of the 47 lesson, key and outline reference groups resolved. The navigation checker also matched 64 Arabic-numbered contents entries in L and 37 in W. The preface at vii was checked separately. Running heads are covered by T8.

| Printed source ledger | Checked | Not checked |
|---|---:|---:|
| Introduction and first act | 120 | 9 |
| Judgment | 47 | 6 |
| Third act | 56 | 11 |
| Front matter, reading and remaining units | 60 | 4 |
| **Total** | **283** | **30** |

A ledger entry is a source-list occurrence, a located attribution or a phrase check in its teaching unit. Exact repeats in the same unit’s key and outline are consolidated. 283 does not mean 283 distinct works. Edition checks and checks of particular claims are counted separately.

| Weight | Findings | Lesson book | Workbook | Course | Sure | Likely | Unsure |
|---|---:|---:|---:|---:|---:|---:|---:|
| Wrong answer | 18 | 1 | 4 | 18 | 13 | 5 | 0 |
| Wrong doctrine | 25 | 9 | 4 | 25 | 24 | 1 | 0 |
| Wrong citation | 4 | 2 | 1 | 4 | 3 | 1 | 0 |
| Ambiguous question | 20 | 5 | 8 | 19 | 12 | 8 | 0 |
| Small slip | 29 | 12 | 14 | 28 | 26 | 3 | 0 |
| **Total** | **96** | **29** | **31** | **94** | **78** | **18** | **0** |

The **96 numbered findings** comprise 50 that touch print and 46 confined to the course. Of the 50, 48 recur in the course and two are confined to print. Ten concern both books. The location columns overlap. Related passages can call for different changes. F03 concerns doctrine, while T2 concerns an ambiguous question. Source comparisons and open interpretive questions have no extra count. C3a counts the generated answer problem only.

**Where no answer change was found.** With the intended readings, the Study Check letters stand. L15.5 needs a second answer or a revised choice. The question about the product of the first act still needs a clearer stem (F07). I found no separate wrong keys in regular W I–III or V–XXI, subject to the ambiguities listed above. The 200 answers in IX–XVIII agreed with the independent calculations. No separate key replacement was found in Reviews 1–4 or 6. The answer to regular XIX.18 remains (b). I found no substantive error in the two Aristotle reading passages, page destinations, 20 Exercise VI solutions or 20 Exercise IX solutions. The outline defects are listed individually.

## Reproduction

Run at the repository root using Python 3 and Node. Tested with Python 3.12.16 and Node 26.10.0. The logic checks require only the standard libraries and the course files. The optional last command needs `pypdf` and the original local books. No PDF is included. The input fingerprints are recorded at the top of [Part One](part-one.md).

```sh
D=reviews/ars-logica-essentials/checker
for name in one two three reviews
do
  python3 -B "$D/$name.py" || exit 1
done
python3 -B "$D/course1.py" . --all
python3 -B "$D/course2.py" . --all
python3 -B "$D/course3.py" . 250 --all
python3 -B "$D/late.py" --all

python3 -B "$D/refs.py" "$HOME/Downloads/Essentials-of-Logic.pdf" "$HOME/Downloads/Essentials-of-Logic-Workbook.pdf"
```

Omit `--all` for summaries. The checker reports discrepancies as output. A successful run means the comparisons finished. Printed answers are compared after the independent calculations. The English assignments and judgments about real examples are stated or encoded separately. In the independent book comparison the only sources of the student-facing words were the PDFs. The second stage calls the course’s own generation and marking functions. It does not reuse their answers as the criterion of correctness.

The four runs generate **90,250 draws**, including repeated items and deliberate overlap between runs. Internal sets 1–4 are I–IV, 27 is V, 5–18 are VI–XIX, 19 is XXI, 20 is XX and 21 is XXII. Internal 22–26 correspond to supplementary XXIII–XXVII. See [index.html:2886](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L2886), 5591–5629. The single parameter called level is tested from 1 through 5 even where a generator does not vary its content by level. Static review checks can overlap with targeted runs. Their counts must not be added to obtain new questions.

### I–IV and supposition

Run `course1.py` with Python 3 and Node from the root. Draw numbers use exercise/level/one-based draw from seed 112358. The checker uses [one.py](checker/one.py) for the formal examples and partition test. It samples 500 draws per level I–V for sets 1, 2, 3, 4 and 22, 12,500 total, and inspects 153 fixed reviews across three rounds for logic, act1, adv-pred, adv-cat, adv-defdiv and adv-supp. None had a missing key, broken option count or missing reason. The shuffling and marking paths are [index.html:4952–62](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L4952-L4962), 4982–94, 5214–25, 5266–72, 5594–97, 6281–85 and [ars-engine.js:2088–94](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2088-L2094), 6137–43.

Independent classification or calculation agreed on 5,696 draws. These include 1,439 predicable identifications, 278 sorts, 812 category names, 666 category examples, 536 division kinds, 633 definition kinds, 756 marked terms and 271 existence questions. All 305 computed divisions matched including all acceptable choices in 158 multiple-fault cases. The mathematical check uses a pentagon beyond the engine’s restricted figures and Euclid’s exclusive isosceles. Classification agreement does not establish the truth of each example.

Counterexamples affected the available answers in 217 distinct draws. One draw can contain several offending choices. The table gives all families, counts and first locator in each column. The last column records a false general assurance of correctness even where the narrower tested rule need not change the key. Pass `--all` for every occurrence with options and accepted text.

| Family | Extra answer | No sound choice | Explanation alone |
|---|---|---|---|
| C1a prose | 44 from 3/1/8 | 2 from 3/2/85 | 59 from 3/1/23 |
| F02 knife | 29 from 4/1/1 | 2 from 4/2/209 | 86 from 4/1/2 |
| C1b key | 37 from 4/1/11 | 1 at 4/2/467 | 94 from 4/1/17 |
| C1b window | 26 from 4/1/91 | 1 at 4/2/260 | 97 from 4/1/25 |
| C1b nest | 25 from 4/3/163 | 4 from 4/5/275 | 46 from 4/3/19 |
| C1b seed | 27 from 4/3/109 | 4 from 4/3/394 | 50 from 4/3/22 |
| C1b lamp | 23 from 4/5/26 | 2 from 4/5/31 | 0 |

C1i affected 22/4/435, 22/5/15, 22/5/45 and 22/5/160. Two F14 rationales occurred at 4/5/247 and 4/5/468. The division of statements occurred 39 times from 3/5/15, counted separately as a source difference. The tests cover selected ordinary names and alternatives. The advanced cards, explanations, recitations and fixed reviews were screened for substantive issues. Independent edition-by-edition checks of all course-only bibliographies were outside this comparison.

### V–VIII and compound propositions

The traditional square and affirmative-only existential import are implemented for direct answer generation. With the existence assumption in J02, no separate primary symbol or letter disagreement was found in V–VIII. Without it, the stronger answer does not follow on 92 E and 103 O obversions and 102 A, 15 E and 111 O contrapositions, 423 total. There were 330 explicit empty-subject cases with correct “none”. The 78 numeral cases in C2i distinguish a modal reading from the reading obtained by splitting the numeral phrase.

Run `python3 -B reviews/ars-logica-essentials/checker/course2.py` from the course root, or supply that root as an argument. Requires Node and [two.py](checker/two.py). At 72539fed, the checker used 600 draws per set, level (1–5) and language flag (letters or English), 6,000 each for sets 27, 5, 6, 7 and 23, 30,000 total. V covered all 47 ordinary items. VI covered eight orientations and 36 allowed figure and form pairs. All 590,336 four-state submissions over those patterns gave the expected accept/reject result. VII covered 24 directed truth cases, 20 operation and existence patterns, ten placements, and 4,060 submissions of the rendered key. VIII covered 24 directed truth cases, 36 pairs of modal wordings, 20 sense items. Set 23 covered 55 stock prompts, ten generated truth rows and seven yard outcomes. The computational checks use manually coded forms, subject properties and ordinary readings. They check relations and outcomes under those readings. They do not prove the English premises true or exhaust all English combinations. The compound contradiction tests check the connective and negations, with the component phrases separately inspected. Counts in different flags overlap. The checker prints a reproducible first locator in set, level, language, one-based draw order for each.

I read the corresponding instructional and quiz paths, including [index.html:3522–3631](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3522-L3631),3825–3843,4087–4188 (56), [ars-advanced.js:576–699](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L576-L699),722–817,842–951 (72), [ars-reviews.js:82–113](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L82-L113),271–366 (96 in three rounds), and corresponding brief, quick, section and mastery outlines. The 224 fixed items are manual comparisons with key positions retained as regression checks. The tests do not count those positions as independent proof. The code paths inspected include [index.html:5598–5607](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5598-L5607),5687,5785–5840,5963,6220–6238,6283, [teacher-runner.js:216–225](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/teacher-runner.js#L216-L225),403–455,841–842,887 and [ars-engine.js:6144–6151](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L6144-L6151),6299–6316. No browser run is claimed here. Extra historical assertions solely in the advanced studies were not exhaustively checked against editions.

### IX–XVIII and reduction

Run `python3 -B reviews/ars-logica-essentials/checker/course3.py . 250 --all` at the course root. Addresses are internal set / level / draw, all one-based for level and draw. The script prints all individual addresses for each flagged family, with the first example. It compares the engine outputs with Part One calculations in `three.py` plus the distinctions described above. The seeded stream restarts for each set and level. Printing does not move the next draw. Student routing is [index.html:5610–5624](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L5610-L5624). Quiz routing is [ars-engine.js:6153–6168](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L6153-L6168) and 5571. Study review selection and shuffling are at [index.html:4952–4963](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L4952-L4963) and 5192–5221. Guided review calls the same exercise generators at 7677–7690.

- 13,750 generated questions, 250 at each of five levels for each internal set 8–17 and 24. The printed answer fields agreed with live canonical answers. The 256 form checks agreed in validity and rule violations. All 64 premise pairs agreed in a separate exhaustive comparison. All 24 valid diagrams occurred. Of 64 ordered premise arrangements, 56 appeared in generated XII. The paired extreme terms in both orders with all four forms and “none” were tested. All 4,117 links of the 1,250 chains were read back from the displayed propositions. I found no other key disagreements in this group.
- In XVI, 573 ordinary categorical, 334 compound and 343 modal. C3a affected 15/4/104 (EAO, singular middle), 16/3/128, 16/4/72, 16/5/58, 16/5/110, 16/5/167, 16/5/194 (EAO), 16/3/83, 16/4/70, 16/5/138 (EIO). All ten are figure III, plain major and contingent minor. These are disagreements only under strict two-sided contingency. Seven further OAO cases in XVII are unresolved, 16/3/195, 16/3/202, 16/3/240, 16/4/13, 16/4/163, 16/4/173, 16/5/181. I.21, 39b31–40a1 uses reductio for Bocardo and illustrates the reverse mixture, so I have not counted those seven as wrong. Two XVI proposals stronger than either interpretation are correctly rejected.
- C3b rejected 53 E and 49 I converses. C3c fired on 33 EAO-1, 51 EAO-2, 39 EAO-3 and 27 EAO-4 when the required mark was omitted. T6's exceptional legend affected 37 AEO-2 and 20 AEO-4. C3d applied to 218 necessary and 222 plain answers when choosing contingency. C3h applied to 57 modal items. These feedback tests do not add generated questions. Set 24 generated 432 figure questions, 376 mood/figure, 235 reduction targets and 207 operations. Thirteen operations had C3g, first at 24/4/47. The names and targets matched the parsed syllogisms.
- I read Third Act and IX–XVIII study material and 72 checks in [index.html:3637–3752](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L3637-L3752), 3862–3932, 4191–4404. Advanced study decks and 66 checks at [ars-advanced.js:955–1323](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-advanced.js#L955-L1323), plus 87 review prompts and intended answers in [ars-reviews.js:114–142](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-reviews.js#L114-L142), 367–455, three rounds for act3, adv-fig, adv-red, adv-mods. Recitation variants include [recitation-sections.js:17–18](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-sections.js#L17-L18), 49–50, 53–54, 57–58, [recitation-quick.js:257–344](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-quick.js#L257-L344) and 958–1195, [recitation-brief.js:30–37](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/recitation-brief.js#L30-L37), 90–110 and [course-text.js:19](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/course-text.js#L19), 35–39, 57–66, 73. Those four groups contain 26 brief, 43 full and 87 mastery lines, with 43 quick entries. These repetitions are not additional questions. The free diagram checks were function calls, not browser rendering. No end-to-end browser or printed teacher PDF test. English paraphrase templates were inspected, not independently machine-parsed. The script checks the conventional reduction names and operation choices, not arbitrary alternate proof paths.

### XIX–XXII and the supplementary exercises on extended arguments and demonstration

The `late.py` run uses `late.cjs` and seed 9457029. It takes 1,000 draws at each level for internal sets 18 and 19, and 400 per level for 20, 21, 25, 26, 1, 2, 3, 4, 27, 22, 23 and 24. The 34,000 draws include a separate check of answer formatting for the earlier multiple-choice sets.

- **XIX.** All 2,296 directed A/E/I/O comparisons between distinct terms in the permitted groups matched the stored facts. No stored subject was empty. A separate temporary empty-set test exposes C4c. All 5,000 original verdicts, displayed truth values and printed answer letters agreed with the independent rules applied to those facts. The disagreements arose when testing the *adequacy* of the stored examples against the stated meanings.
- **Two added examples.** A powered survey aircraft counts as a tool, a thing made by man and a thing that can fly. A cherry tree grown for blossom counts as flower in the course’s sense, tree, plant and living thing. The first changes E and I in both directions between a flyer and either a tool or an artifact, and A and O from flyer to animal and to living thing. The second changes E and I in both directions between tree and flower. That is 16 directed results. The changed results affect at least one truth value in 150 XIX draws. Of those, 55 verdicts change, 50 from sound to unsound and five the other way. Of the 55, 46 concern flying things and nine concern flowers. Thirteen evaluations of missing premises in XXI also change. These are tests under the stated senses. They do not certify every other class in the model.
- **XXI.** The independently derived completion sets agreed for all 64 patterns of given premise, placement and conclusion. Of 5,000 draws, 2,689 were typed and 2,311 used the curated bank. For each typed item the checker tried the eight candidates and “none,” and resubmitted the printed answers. There was no formal grading difference. C4a concerns the additional sentence about soundness. Its 211 prompts were identified using only the unmodified facts. Each affected completion appears in the detailed output.
- **XX, XXII and the additional banks.** In 2,000 draws of internal set 25, all 255 letter sorites, 150 letter dilemmas and 68 chain-length tests agreed with the independent calculations. There were 2,000 draws each of sets 20, 21 and 26. Their question templates and the banks for the later exercises were checked by reading. The automated comparisons of curated options establish that the selected letter refers to the intended option. Their intellectual merits are assessed separately above.
- **Grading and review.** The checker found no broken option reference or duplicate alternatives in the 435 review questions across 18 decks, three rounds each. In 26,311 multiple-choice draws, including 115 with multiple accepted indices, the stored answers matched the printed option text after reordering. Relevant code includes [ars-engine.js:2088–2096](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/ars-engine.js#L2088-L2096), 6206–6220 and [index.html:4952–4961](https://github.com/gcrastinus/ars-syllogistica/blob/72539fed2bcd8a198b54915051ebbd4efe666a2b/index.html#L4952-L4961), 5193–5225, 6281–6285. No separate error appeared in the shuffling of these choices.

## Draw index

Open a group to see the individual cases from the comparison. These are the output positions within each separate run, including repeated templates. For example, `6/3/letters` followed by 10 denotes the tenth draw of set 6, level 3, with letters. For three-part addresses the language is fixed by the script, and `18.1.166` is the same address as `18/1` followed by 166. For a changed tacit premise the suffix identifies its form and term order. The `--all` output of late.py additionally lists each accepted completion that would elicit false assurance.

A row can identify a condition, a feedback problem or a disputed interpretation. It does not always signify an incorrect primary key. Separate rows can cover the same draw. The last group indexes recurring bank examples so that a correct answer with a bad explanation can also be reproduced.

<details>
<summary>I–IV and supposition · course1.py</summary>

| Case | Set / level / optional language | Draw numbers |
|---|---|---|
| C1a · prose and verse explanation | 3/1 | 23, 24, 25, 59, 81, 99, 115, 130, 148, 168, 175, 202, 231, 246, 279, 289, 290, 313, 316, 329, 331, 343, 362, 365, 372, 374, 384, 391, 416, 422, 427, 429, 481, 493 |
| C1a · prose and verse explanation | 3/2 | 25, 138, 142, 195, 234, 235, 251, 317, 366, 403, 408, 434, 438 |
| C1a · prose and verse explanation | 3/3 | 48, 107, 109, 196, 199, 230, 238, 252, 270, 331, 367, 495 |
| C1a · prose and verse extra answer | 3/1 | 8, 9, 16, 21, 40, 61, 77, 110, 119, 131, 139, 184, 234, 236, 255, 256, 277, 280, 292, 312, 317, 334, 336, 347, 358, 359, 417, 459, 476, 477, 489 |
| C1a · prose and verse extra answer | 3/2 | 62, 175, 178, 238, 294, 327, 370, 430, 481, 492 |
| C1a · prose and verse extra answer | 3/3 | 103, 122, 265 |
| C1a · prose and verse no sound option | 3/2 | 85, 293 |
| C1b · key explanation | 4/1 | 17, 32, 36, 43, 49, 66, 69, 83, 86, 92, 100, 105, 118, 120, 123, 140, 163, 166, 174, 186, 191, 198, 213, 220, 228, 241, 261, 267, 275, 295, 305, 326, 331, 358, 391, 397, 411, 424, 427, 458, 462, 463, 471, 477, 483, 490, 492, 494 |
| C1b · key explanation | 4/2 | 11, 44, 57, 71, 83, 102, 116, 117, 128, 137, 150, 172, 180, 192, 242, 259, 261, 266, 283, 322, 364, 367, 461, 487 |
| C1b · key explanation | 4/3 | 6, 23, 33, 35, 53, 78, 102, 119, 194, 222, 247, 272, 285, 300, 301, 329, 331, 353, 387, 436, 449, 485 |
| C1b · key extra answer | 4/1 | 11, 67, 80, 107, 135, 142, 151, 182, 199, 226, 240, 245, 293, 309, 325, 334, 347, 362, 367, 381, 398, 402, 409, 414, 416, 443 |
| C1b · key extra answer | 4/2 | 16, 59, 216, 268, 345, 369, 486 |
| C1b · key extra answer | 4/3 | 43, 83, 134, 402 |
| C1b · key no sound option | 4/2 | 467 |
| C1b · lamp extra answer | 4/5 | 26, 73, 81, 130, 137, 148, 153, 158, 167, 177, 217, 249, 258, 288, 352, 369, 381, 411, 412, 426, 436, 478, 496 |
| C1b · lamp no sound option | 4/5 | 31, 261 |
| C1b · nest explanation | 4/3 | 19, 21, 33, 96, 151, 196, 201, 257, 258, 261, 279, 285, 342, 346, 374, 393 |
| C1b · nest explanation | 4/4 | 14, 53, 69, 72, 82, 98, 111, 122, 143, 162, 177, 202, 227, 254, 255, 266, 281, 313, 314, 348, 354, 387, 395, 427, 433, 441, 443, 452, 475, 499 |
| C1b · nest extra answer | 4/3 | 163, 192 |
| C1b · nest extra answer | 4/4 | 75, 357, 467 |
| C1b · nest extra answer | 4/5 | 51, 64, 78, 140, 148, 175, 177, 178, 192, 196, 210, 214, 223, 250, 298, 399, 429, 444, 453, 489 |
| C1b · nest no sound option | 4/5 | 275, 341, 400, 428 |
| C1b · seed explanation | 4/3 | 22, 32, 39, 88, 96, 123, 192, 206, 219, 229, 292, 305, 306, 316, 361, 384, 393, 486 |
| C1b · seed explanation | 4/4 | 7, 21, 32, 57, 98, 128, 138, 162, 180, 194, 197, 199, 204, 212, 227, 229, 241, 250, 266, 283, 316, 323, 334, 336, 395, 409, 430, 434, 452, 453, 482, 492 |
| C1b · seed extra answer | 4/3 | 109, 177, 207, 494 |
| C1b · seed extra answer | 4/4 | 66, 281, 337 |
| C1b · seed extra answer | 4/5 | 15, 66, 90, 101, 135, 184, 192, 201, 229, 244, 307, 309, 326, 344, 346, 388, 412, 420, 453, 487 |
| C1b · seed no sound option | 4/3 | 394 |
| C1b · seed no sound option | 4/4 | 360 |
| C1b · seed no sound option | 4/5 | 372, 434 |
| C1b · window explanation | 4/1 | 25, 38, 46, 50, 68, 83, 94, 97, 100, 123, 124, 128, 144, 150, 154, 163, 177, 191, 193, 205, 206, 208, 222, 225, 228, 235, 237, 241, 247, 248, 254, 271, 275, 277, 289, 297, 326, 329, 336, 339, 340, 344, 355, 360, 374, 380, 389, 391, 399, 413, 418, 421, 431, 438, 442, 446, 454, 471, 473, 490, 492 |
| C1b · window explanation | 4/2 | 51, 56, 112, 120, 148, 180, 189, 211, 220, 233, 264, 270, 318, 339, 367, 382, 388, 400, 415, 483, 494, 495, 500 |
| C1b · window explanation | 4/3 | 22, 77, 181, 222, 231, 258, 286, 352, 409, 416, 459, 484, 487 |
| C1b · window extra answer | 4/1 | 91, 101, 135, 137, 169, 170, 175, 178, 287, 294, 300, 307, 312, 372, 422, 443, 451 |
| C1b · window extra answer | 4/2 | 216, 377, 473 |
| C1b · window extra answer | 4/3 | 39, 89, 118, 150, 397, 479 |
| C1b · window no sound option | 4/2 | 260 |
| C1i · old mill | 22/4 | 435 |
| C1i · old mill | 22/5 | 15, 45, 160 |
| F02 · knife explanation | 4/1 | 2, 3, 7, 20, 33, 40, 52, 57, 77, 111, 126, 135, 143, 150, 151, 169, 170, 175, 178, 199, 220, 222, 237, 245, 253, 260, 280, 294, 306, 309, 322, 337, 347, 365, 374, 380, 384, 394, 402, 403, 414, 416, 440, 451, 480, 485 |
| F02 · knife explanation | 4/2 | 11, 16, 17, 123, 144, 161, 215, 238, 268, 271, 293, 306, 321, 349, 356, 363, 367, 381, 385, 395, 402, 437, 461, 479 |
| F02 · knife explanation | 4/3 | 6, 14, 78, 168, 176, 179, 200, 217, 292, 299, 306, 329, 454, 459, 467, 484 |
| F02 · knife extra answer | 4/1 | 1, 46, 49, 56, 60, 79, 103, 147, 239, 288, 289, 305, 358, 373, 376, 399, 413, 446, 452, 476, 483 |
| F02 · knife extra answer | 4/2 | 27, 261, 322, 332 |
| F02 · knife extra answer | 4/3 | 4, 109, 207, 355 |
| F02 · knife no sound option | 4/2 | 209, 448 |
| F14 · point explanation | 4/5 | 247, 468 |
| Source · source difference | 3/5 | 15, 36, 37, 63, 72, 82, 98, 116, 122, 133, 146, 147, 161, 195, 225, 229, 231, 237, 260, 261, 282, 288, 332, 337, 339, 348, 349, 361, 364, 376, 383, 387, 415, 423, 433, 471, 473, 492, 495 |

</details>

<details>
<summary>V–VIII and compound propositions · course2.py</summary>

| Case | Set / level / optional language | Draw numbers |
|---|---|---|
| C2a · picture contrapositive A | 6/3/letters | 10, 18, 24, 47, 82, 90, 100, 199, 206, 223, 226, 297, 316, 325, 342, 344, 345, 347, 348, 352, 388, 412, 430, 546, 572, 578, 584 |
| C2a · picture contrapositive A | 6/3/english | 6, 29, 159, 207, 290, 320, 343, 371, 384, 386, 421, 437, 449, 493, 543, 546, 548, 581 |
| C2a · picture contrapositive A | 6/4/letters | 47, 51, 57, 92, 97, 241, 516, 586, 591 |
| C2a · picture contrapositive A | 6/4/english | 12, 67, 124, 215, 315, 333, 374, 379, 380, 388, 410, 475, 526, 564 |
| C2a · picture contrapositive A | 6/5/letters | 17, 33, 73, 113, 124, 127, 140, 161, 200, 216, 224, 227, 360, 370, 410, 437, 462, 562, 576, 583 |
| C2a · picture contrapositive A | 6/5/english | 74, 109, 152, 235, 281, 301, 309, 319, 342, 424, 441, 465, 471, 555 |
| C2a · picture contrapositive E | 6/5/letters | 58, 260, 438, 581 |
| C2a · picture contrapositive E | 6/5/english | 29, 96, 222, 337, 343, 373, 409, 457, 470, 558, 576 |
| C2a · picture contrapositive O | 6/3/letters | 3, 5, 26, 53, 71, 137, 142, 153, 182, 222, 225, 233, 244, 267, 282, 296, 300, 310, 370, 434, 441, 446, 477, 478, 479, 489, 534, 542, 548, 573, 582, 595 |
| C2a · picture contrapositive O | 6/3/english | 32, 51, 62, 69, 98, 101, 173, 177, 199, 212, 218, 231, 256, 268, 284, 316, 340, 391, 403, 418, 428, 446, 492, 511, 551, 554, 560 |
| C2a · picture contrapositive O | 6/4/letters | 58, 62, 66, 174, 187, 192, 204, 240, 269, 308, 348, 398, 478, 572, 585, 598 |
| C2a · picture contrapositive O | 6/4/english | 65, 129, 165, 183, 200, 247, 293, 307, 342, 482, 488, 489, 562 |
| C2a · picture contrapositive O | 6/5/letters | 1, 2, 11, 18, 156, 247, 273, 371, 392, 459, 557, 585 |
| C2a · picture contrapositive O | 6/5/english | 55, 62, 68, 99, 166, 188, 304, 397, 402, 577, 584 |
| C2b · wrong named operation accepted contrapositive | 6/4/letters | 33, 75, 79, 96, 108, 117, 121, 140, 143, 246, 265, 326, 409, 427, 458, 460, 583 |
| C2b · wrong named operation accepted contrapositive | 6/4/english | 134, 203, 210, 222, 246, 288, 314, 322, 375, 455, 467, 472, 517, 559, 569, 584 |
| C2b · wrong named operation accepted contrapositive | 6/5/letters | 21, 85, 139, 231, 292, 312, 365, 430, 538, 560 |
| C2b · wrong named operation accepted contrapositive | 6/5/english | 63, 158, 313, 333, 367, 442, 451 |
| C2b · wrong named operation accepted converse | 6/3/letters | 56, 72, 168, 229, 354, 364, 433, 442, 516, 535, 581 |
| C2b · wrong named operation accepted converse | 6/3/english | 9, 20, 100, 132, 154, 161, 216, 221, 245, 251, 270, 293, 305, 336, 440, 497, 498 |
| C2b · wrong named operation accepted converse | 6/4/letters | 72, 141, 150, 267, 286, 341, 367, 467, 567, 569 |
| C2b · wrong named operation accepted converse | 6/4/english | 56, 86, 142, 173, 179, 199, 231, 250, 459, 575 |
| C2b · wrong named operation accepted converse | 6/5/letters | 53, 59, 70, 102, 160, 251, 277, 296, 309, 372, 403, 423, 425, 527, 539, 545 |
| C2b · wrong named operation accepted converse | 6/5/english | 23, 45, 51, 198, 216, 280, 371, 421, 431, 474, 586, 597 |
| C2b · wrong named operation accepted empty contrapositive | 6/4/letters | 37, 83, 102, 104, 106, 115, 136, 155, 167, 169, 179, 189, 200, 248, 270, 278, 302, 306, 356, 358, 378, 388, 414, 417, 433, 447, 451, 468, 510, 511, 521, 531, 547, 551, 555, 564 |
| C2b · wrong named operation accepted empty contrapositive | 6/4/english | 3, 18, 24, 26, 30, 42, 49, 87, 112, 118, 170, 190, 211, 228, 229, 272, 278, 295, 317, 327, 346, 364, 393, 400, 404, 417, 426, 447, 457, 458, 480, 496, 504, 510, 512, 524, 530, 547, 550, 553, 567 |
| C2b · wrong named operation accepted empty contrapositive | 6/5/letters | 30, 36, 38, 52, 61, 66, 106, 110, 112, 118, 143, 145, 158, 190, 198, 248, 253, 270, 283, 291, 302, 307, 338, 341, 345, 356, 376, 380, 394, 396, 411, 417, 418, 424, 474, 484, 530, 531, 540, 543, 554, 588, 595 |
| C2b · wrong named operation accepted empty contrapositive | 6/5/english | 20, 21, 22, 24, 94, 124, 136, 159, 167, 172, 176, 178, 180, 187, 200, 208, 214, 217, 228, 230, 240, 242, 247, 255, 283, 284, 331, 360, 362, 381, 396, 400, 410, 411, 414, 438, 448, 458, 475, 478, 492, 505, 517, 521, 543, 545, 548, 563, 565 |
| C2b · wrong named operation accepted empty obverse | 6/4/letters | 3, 5, 10, 13, 43, 48, 65, 70, 84, 111, 113, 125, 132, 139, 151, 211, 213, 237, 243, 305, 310, 314, 323, 325, 335, 351, 366, 371, 387, 390, 392, 407, 412, 429, 431, 452, 480, 485, 486, 517, 530, 544, 556 |
| C2b · wrong named operation accepted empty obverse | 6/4/english | 4, 11, 20, 33, 46, 55, 59, 66, 69, 70, 97, 113, 131, 147, 157, 163, 195, 201, 207, 230, 232, 242, 249, 277, 281, 305, 318, 330, 345, 370, 390, 396, 424, 427, 435, 440, 450, 456, 461, 471, 483, 505, 514, 519, 536, 554, 579, 590 |
| C2b · wrong named operation accepted empty obverse | 6/5/letters | 149, 186, 222, 267, 281, 300, 322, 335, 342, 349, 359, 368, 373, 412, 413, 445, 461, 470, 486, 492, 506, 533, 536, 541, 552, 586 |
| C2b · wrong named operation accepted empty obverse | 6/5/english | 25, 31, 53, 58, 59, 61, 95, 106, 123, 133, 156, 183, 194, 201, 211, 243, 251, 267, 268, 299, 316, 329, 347, 355, 368, 387, 415, 416, 423, 429, 440, 449, 462, 463, 476, 498, 506, 522, 526, 527, 528, 542, 551, 568 |
| C2b · wrong named operation accepted equipollent | 6/4/letters | 11, 28, 74, 86, 89, 122, 127, 133, 148, 217, 218, 224, 234, 239, 285, 299, 316, 370, 372, 379, 383, 418, 432, 442, 448, 455, 465, 487, 514, 540, 558, 580, 600 |
| C2b · wrong named operation accepted equipollent | 6/4/english | 29, 34, 36, 40, 62, 72, 138, 140, 154, 174, 176, 182, 185, 193, 224, 240, 251, 256, 260, 263, 266, 286, 290, 311, 353, 354, 359, 360, 366, 367, 376, 407, 421, 428, 433, 437, 466, 469, 484, 535, 551 |
| C2b · wrong named operation accepted equipollent | 6/5/letters | 10, 13, 37, 78, 83, 87, 89, 101, 132, 172, 173, 178, 189, 191, 208, 209, 210, 239, 274, 279, 280, 286, 287, 337, 339, 355, 377, 398, 405, 429, 431, 433, 442, 450, 452, 455, 480, 511, 520, 551, 565, 575 |
| C2b · wrong named operation accepted equipollent | 6/5/english | 13, 18, 28, 34, 35, 49, 72, 78, 82, 83, 85, 110, 114, 117, 160, 169, 174, 181, 190, 207, 220, 249, 275, 286, 287, 297, 310, 314, 324, 339, 351, 354, 358, 359, 363, 370, 378, 398, 406, 420, 452, 455, 460, 466, 469, 481, 490, 491, 497, 513, 547, 594, 595 |
| C2d · E to O witness text F | 6/2/letters | 95, 105, 307, 385, 499, 572 |
| C2d · E to O witness text F | 6/2/english | 63, 124, 178, 180, 182, 394, 401, 511 |
| C2d · E to O witness text F | 6/3/letters | 210, 258, 303, 306, 319, 327, 363, 384, 461, 487, 502 |
| C2d · E to O witness text F | 6/3/english | 7, 26, 50, 60, 137, 153, 170, 242, 304, 347, 427, 473 |
| C2d · E to O witness text F | 6/4/letters | 49, 107, 163, 205, 221, 257, 354, 382, 436, 439, 574 |
| C2d · E to O witness text F | 6/4/english | 167, 186, 252, 319, 350, 356, 357, 507 |
| C2d · E to O witness text F | 6/5/letters | 67, 79, 153, 199, 207, 219, 246, 255, 323, 476, 555, 593 |
| C2d · E to O witness text F | 6/5/english | 47, 116, 154, 236, 250, 293, 425, 480, 482 |
| C2d · E to O witness text T | 6/2/letters | 61, 123, 148, 157, 158, 171, 319, 341, 349, 355, 442 |
| C2d · E to O witness text T | 6/2/english | 114, 147, 165, 209, 221, 280, 370, 373, 458, 482, 553, 577, 598 |
| C2d · E to O witness text T | 6/3/letters | 14, 243, 460, 504, 533 |
| C2d · E to O witness text T | 6/3/english | 8, 133, 184, 351, 513, 565 |
| C2d · E to O witness text T | 6/4/letters | 2, 126, 159, 365, 449, 526, 527, 561, 589 |
| C2d · E to O witness text T | 6/4/english | 115, 164, 216, 223, 264, 282, 289, 328, 339, 594 |
| C2d · E to O witness text T | 6/5/letters | 84, 144, 201, 329, 400, 495, 524, 567 |
| C2d · E to O witness text T | 6/5/english | 7, 70, 144, 150, 276, 285, 294, 361, 494, 518, 567 |
| C2e · modal feedback N | 7/2/letters | 20, 29, 182, 226, 249, 420, 586 |
| C2e · modal feedback N | 7/2/english | 29, 69, 165, 195, 218, 242, 255, 386, 497 |
| C2e · modal feedback N | 7/3/letters | 63, 69, 106, 219, 235, 247, 249, 286, 326, 542, 543, 556 |
| C2e · modal feedback N | 7/3/english | 42, 67, 94, 96, 200, 344, 349, 411, 415, 440, 527 |
| C2e · modal feedback N | 7/4/letters | 1, 16, 32, 70, 80, 113, 211, 228, 259, 262, 277, 356, 502 |
| C2e · modal feedback N | 7/4/english | 64, 271, 335, 377, 433, 435, 493 |
| C2e · modal feedback N | 7/5/letters | 7, 111, 131, 137, 213, 256, 365, 550, 595 |
| C2e · modal feedback N | 7/5/english | 16, 52, 54, 140, 183, 233, 248, 258, 358, 461, 510 |
| C2e · modal feedback X | 7/2/letters | 31, 85, 199, 390, 425, 464, 516, 550, 584, 592 |
| C2e · modal feedback X | 7/2/english | 14, 72, 121, 206, 260, 294, 351, 364, 379, 493, 498, 523, 582 |
| C2e · modal feedback X | 7/3/letters | 29, 30, 55, 100, 149, 157, 191, 225, 227, 293, 341, 374, 409, 439, 567 |
| C2e · modal feedback X | 7/3/english | 24, 97, 246, 324, 325, 486, 519 |
| C2e · modal feedback X | 7/4/letters | 145, 175, 212, 392, 464, 534 |
| C2e · modal feedback X | 7/4/english | 29, 31, 47, 75, 162, 212, 213, 266, 316, 318, 329, 332, 447, 502, 517, 580 |
| C2e · modal feedback X | 7/5/letters | 14, 53, 173, 195, 234, 236, 261, 401, 444, 469, 512 |
| C2e · modal feedback X | 7/5/english | 57, 63, 84, 187, 206, 321, 464, 477, 481, 502, 520, 554, 565 |
| C2h · E accidental converse rejected | 6/1/letters | 20, 23, 57, 74, 75, 86, 96, 114, 116, 119, 134, 138, 162, 164, 170, 179, 194, 200, 231, 239, 259, 311, 316, 338, 346, 347, 350, 366, 371, 379, 404, 407, 440, 444, 453, 463, 477, 483, 507, 537, 543, 579 |
| C2h · E accidental converse rejected | 6/1/english | 11, 16, 35, 75, 93, 111, 117, 125, 130, 150, 151, 153, 176, 183, 191, 204, 217, 218, 235, 241, 258, 260, 262, 264, 271, 275, 280, 297, 301, 323, 363, 366, 374, 382, 407, 408, 418, 425, 427, 439, 446, 457, 460, 475, 488, 504, 514, 529, 534, 537, 538, 551, 555, 589, 600 |
| C2h · E accidental converse rejected | 6/2/letters | 21, 32, 58, 73, 74, 75, 87, 89, 121, 137, 140, 149, 155, 209, 218, 268, 278, 286, 297, 332, 335, 351, 357, 361, 373, 377, 381, 382, 389, 446, 457, 525, 529, 537, 540, 555, 556, 573, 592 |
| C2h · E accidental converse rejected | 6/2/english | 9, 21, 22, 42, 46, 71, 142, 143, 149, 154, 160, 162, 167, 191, 232, 236, 244, 260, 297, 322, 333, 378, 405, 412, 413, 415, 445, 446, 467, 473, 491, 498, 524, 547, 558, 597 |
| C2h · E accidental converse rejected | 6/3/letters | 22, 170, 175, 198, 241, 266, 291, 369, 508, 528, 552, 566 |
| C2h · E accidental converse rejected | 6/3/english | 45, 119, 141, 180, 200, 226, 286, 330, 411, 420, 490, 503, 582, 591 |
| C2h · E accidental converse rejected | 6/4/letters | 44, 87, 128, 227, 262, 362, 430, 518, 565, 597 |
| C2h · E accidental converse rejected | 6/4/english | 2, 25, 73, 335, 420, 498, 585, 586 |
| C2h · E accidental converse rejected | 6/5/letters | 4, 119, 175, 203, 264, 383, 402, 457, 475, 510, 582, 590 |
| C2h · E accidental converse rejected | 6/5/english | 30, 48, 80, 325, 549 |
| C2i · single sum as subject in divided modal | 7/1/letters | 4, 74, 123, 206, 280, 376, 429, 508 |
| C2i · single sum as subject in divided modal | 7/1/english | 97, 185, 265, 328, 426, 575 |
| C2i · single sum as subject in divided modal | 7/2/letters | 36, 119, 270, 380, 432, 474, 532, 590 |
| C2i · single sum as subject in divided modal | 7/2/english | 56, 111, 234, 298, 349, 411, 545 |
| C2i · single sum as subject in divided modal | 7/3/letters | 123, 197, 253, 334, 386, 471, 539 |
| C2i · single sum as subject in divided modal | 7/3/english | 5, 136, 177, 219, 294, 413, 461, 498 |
| C2i · single sum as subject in divided modal | 7/4/letters | 13, 56, 130, 178, 247, 318, 363, 454, 505 |
| C2i · single sum as subject in divided modal | 7/4/english | 2, 61, 202, 305, 348, 428, 509, 599 |
| C2i · single sum as subject in divided modal | 7/5/letters | 43, 101, 155, 225, 273, 385, 426, 488, 569 |
| C2i · single sum as subject in divided modal | 7/5/english | 7, 71, 101, 159, 257, 364, 492, 578 |
| C2j · prisoner with simple option | 23/2/letters | 54, 198 |
| C2j · prisoner with simple option | 23/3/english | 245 |
| C2k · cow horns Only | 23/4/letters | 27, 123, 125, 214, 231, 251, 259, 423, 570 |
| C2k · cow horns Only | 23/4/english | 286, 428, 538 |
| C2k · cow horns Only | 23/5/letters | 29, 100, 133, 505, 585 |
| C2k · cow horns Only | 23/5/english | 80, 90, 355, 369 |
| C2l · O reversal called converse of A | 6/3/letters | 10, 18, 24, 47, 82, 90, 100, 199, 206, 223, 226, 297, 316, 325, 342, 344, 345, 347, 348, 352, 388, 412, 430, 546, 572, 578, 584 |
| C2l · O reversal called converse of A | 6/3/english | 6, 29, 159, 207, 290, 320, 343, 371, 384, 386, 421, 437, 449, 493, 543, 546, 548, 581 |
| C2l · O reversal called converse of A | 6/4/letters | 47, 51, 57, 92, 97, 241, 516, 586, 591 |
| C2l · O reversal called converse of A | 6/4/english | 12, 67, 124, 215, 315, 333, 374, 379, 380, 388, 410, 475, 526, 564 |
| C2l · O reversal called converse of A | 6/5/letters | 17, 33, 73, 113, 124, 127, 140, 161, 200, 216, 224, 227, 360, 370, 410, 437, 462, 562, 576, 583 |
| C2l · O reversal called converse of A | 6/5/english | 74, 109, 152, 235, 281, 301, 309, 319, 342, 424, 441, 465, 471, 555 |
| C2l · O reversal called converse of O | 6/3/letters | 3, 5, 26, 53, 71, 137, 142, 153, 182, 222, 225, 233, 244, 267, 282, 296, 300, 310, 370, 434, 441, 446, 477, 478, 479, 489, 534, 542, 548, 573, 582, 595 |
| C2l · O reversal called converse of O | 6/3/english | 32, 51, 62, 69, 98, 101, 173, 177, 199, 212, 218, 231, 256, 268, 284, 316, 340, 391, 403, 418, 428, 446, 492, 511, 551, 554, 560 |
| C2l · O reversal called converse of O | 6/4/letters | 58, 62, 66, 174, 187, 192, 204, 240, 269, 308, 348, 398, 478, 572, 585, 598 |
| C2l · O reversal called converse of O | 6/4/english | 65, 129, 165, 183, 200, 247, 293, 307, 342, 482, 488, 489, 562 |
| C2l · O reversal called converse of O | 6/5/letters | 1, 2, 11, 18, 156, 247, 273, 371, 392, 459, 557, 585 |
| C2l · O reversal called converse of O | 6/5/english | 55, 62, 68, 99, 166, 188, 304, 397, 402, 577, 584 |
| C2l · one complement praised | 6/3/letters | 3, 5, 10, 18, 24, 26, 47, 53, 71, 82, 90, 100, 137, 142, 153, 182, 199, 206, 222, 223, 225, 226, 233, 244, 267, 282, 296, 297, 300, 310, 316, 325, 342, 344, 345, 347, 348, 352, 370, 388, 412, 430, 434, 441, 446, 477, 478, 479, 489, 534, 542, 546, 548, 572, 573, 578, 582, 584, 595 |
| C2l · one complement praised | 6/3/english | 6, 29, 32, 51, 62, 69, 98, 101, 159, 173, 177, 199, 207, 212, 218, 231, 256, 268, 284, 290, 316, 320, 340, 343, 371, 384, 386, 391, 403, 418, 421, 428, 437, 446, 449, 492, 493, 511, 543, 546, 548, 551, 554, 560, 581 |
| C2l · one complement praised | 6/4/letters | 47, 51, 57, 58, 62, 66, 92, 97, 174, 187, 192, 204, 240, 241, 269, 308, 348, 398, 478, 516, 572, 585, 586, 591, 598 |
| C2l · one complement praised | 6/4/english | 12, 65, 67, 124, 129, 165, 183, 200, 215, 247, 293, 307, 315, 333, 342, 374, 379, 380, 388, 410, 475, 482, 488, 489, 526, 562, 564 |
| C2l · one complement praised | 6/5/letters | 1, 2, 11, 17, 18, 33, 58, 73, 113, 124, 127, 140, 156, 161, 200, 216, 224, 227, 247, 260, 273, 360, 370, 371, 392, 410, 437, 438, 459, 462, 557, 562, 576, 581, 583, 585 |
| C2l · one complement praised | 6/5/english | 29, 55, 62, 68, 74, 96, 99, 109, 152, 166, 188, 222, 235, 281, 301, 304, 309, 319, 337, 342, 343, 373, 397, 402, 409, 424, 441, 457, 465, 470, 471, 555, 558, 576, 577, 584 |
| C2m · empty contraposition feedback | 6/4/letters | 37, 83, 102, 104, 106, 115, 136, 155, 167, 169, 179, 189, 200, 248, 270, 278, 302, 306, 356, 358, 378, 388, 414, 417, 433, 447, 451, 468, 510, 511, 521, 531, 547, 551, 555, 564 |
| C2m · empty contraposition feedback | 6/4/english | 3, 18, 24, 26, 30, 42, 49, 87, 112, 118, 170, 190, 211, 228, 229, 272, 278, 295, 317, 327, 346, 364, 393, 400, 404, 417, 426, 447, 457, 458, 480, 496, 504, 510, 512, 524, 530, 547, 550, 553, 567 |
| C2m · empty contraposition feedback | 6/5/letters | 30, 36, 38, 52, 61, 66, 106, 110, 112, 118, 143, 145, 158, 190, 198, 248, 253, 270, 283, 291, 302, 307, 338, 341, 345, 356, 376, 380, 394, 396, 411, 417, 418, 424, 474, 484, 530, 531, 540, 543, 554, 588, 595 |
| C2m · empty contraposition feedback | 6/5/english | 20, 21, 22, 24, 94, 124, 136, 159, 167, 172, 176, 178, 180, 187, 200, 208, 214, 217, 228, 230, 240, 242, 247, 255, 283, 284, 331, 360, 362, 381, 396, 400, 410, 411, 414, 438, 448, 458, 475, 478, 492, 505, 517, 521, 543, 545, 548, 563, 565 |
| J02 · tacit contrapositive A | 6/3/letters | 10, 18, 24, 47, 82, 90, 100, 199, 206, 223, 226, 297, 316, 325, 342, 344, 345, 347, 348, 352, 388, 412, 430, 546, 572, 578, 584 |
| J02 · tacit contrapositive A | 6/3/english | 6, 29, 159, 207, 290, 320, 343, 371, 384, 386, 421, 437, 449, 493, 543, 546, 548, 581 |
| J02 · tacit contrapositive A | 6/4/letters | 47, 51, 57, 92, 97, 241, 516, 586, 591 |
| J02 · tacit contrapositive A | 6/4/english | 12, 67, 124, 215, 315, 333, 374, 379, 380, 388, 410, 475, 526, 564 |
| J02 · tacit contrapositive A | 6/5/letters | 17, 33, 73, 113, 124, 127, 140, 161, 200, 216, 224, 227, 360, 370, 410, 437, 462, 562, 576, 583 |
| J02 · tacit contrapositive A | 6/5/english | 74, 109, 152, 235, 281, 301, 309, 319, 342, 424, 441, 465, 471, 555 |
| J02 · tacit contrapositive E | 6/5/letters | 58, 260, 438, 581 |
| J02 · tacit contrapositive E | 6/5/english | 29, 96, 222, 337, 343, 373, 409, 457, 470, 558, 576 |
| J02 · tacit contrapositive O | 6/3/letters | 3, 5, 26, 53, 71, 137, 142, 153, 182, 222, 225, 233, 244, 267, 282, 296, 300, 310, 370, 434, 441, 446, 477, 478, 479, 489, 534, 542, 548, 573, 582, 595 |
| J02 · tacit contrapositive O | 6/3/english | 32, 51, 62, 69, 98, 101, 173, 177, 199, 212, 218, 231, 256, 268, 284, 316, 340, 391, 403, 418, 428, 446, 492, 511, 551, 554, 560 |
| J02 · tacit contrapositive O | 6/4/letters | 58, 62, 66, 174, 187, 192, 204, 240, 269, 308, 348, 398, 478, 572, 585, 598 |
| J02 · tacit contrapositive O | 6/4/english | 65, 129, 165, 183, 200, 247, 293, 307, 342, 482, 488, 489, 562 |
| J02 · tacit contrapositive O | 6/5/letters | 1, 2, 11, 18, 156, 247, 273, 371, 392, 459, 557, 585 |
| J02 · tacit contrapositive O | 6/5/english | 55, 62, 68, 99, 166, 188, 304, 397, 402, 577, 584 |
| J02 · tacit obverse E | 6/2/letters | 10, 49, 67, 81, 93, 136, 143, 231, 310, 358, 383, 397, 399, 412, 470, 493, 547, 553, 586 |
| J02 · tacit obverse E | 6/2/english | 36, 57, 120, 234, 305, 349, 385, 403, 407, 418, 457, 499, 505, 507, 557 |
| J02 · tacit obverse E | 6/3/letters | 17, 115, 123, 197, 234, 259, 275, 279, 294, 322, 362, 371, 386, 418, 425, 440, 522 |
| J02 · tacit obverse E | 6/3/english | 16, 55, 210, 313, 327, 376, 478, 594 |
| J02 · tacit obverse E | 6/4/letters | 77, 164, 256, 318, 339, 350, 405, 491, 524 |
| J02 · tacit obverse E | 6/4/english | 91, 217, 279, 361, 414 |
| J02 · tacit obverse E | 6/5/letters | 74, 303, 347, 420, 549, 564 |
| J02 · tacit obverse E | 6/5/english | 3, 37, 168, 177, 195, 221, 231, 274, 356, 393, 408, 477, 519 |
| J02 · tacit obverse O | 6/2/letters | 172, 200, 213, 224, 233, 236, 312, 336, 344, 404, 456, 458, 486, 523 |
| J02 · tacit obverse O | 6/2/english | 8, 62, 69, 94, 97, 111, 157, 163, 173, 193, 223, 230, 242, 247, 253, 294, 303, 408, 424, 426, 484, 513, 518, 588, 600 |
| J02 · tacit obverse O | 6/3/letters | 36, 112, 125, 141, 193, 256, 391, 400, 497, 525, 560, 561 |
| J02 · tacit obverse O | 6/3/english | 31, 65, 125, 310, 312, 334, 358, 394, 460, 470, 479, 535, 549 |
| J02 · tacit obverse O | 6/4/letters | 124, 190, 193, 197, 203, 477, 492, 533, 594 |
| J02 · tacit obverse O | 6/4/english | 95, 221, 511, 548, 563 |
| J02 · tacit obverse O | 6/5/letters | 34, 41, 47, 68, 80, 99, 379, 453, 466, 521, 529, 532 |
| J02 · tacit obverse O | 6/5/english | 103, 112, 175, 238, 269, 374, 407, 417, 454, 564, 571, 591, 598 |

</details>

<details>
<summary>IX–XVIII and reduction · course3.py</summary>

| Case | Set / level / optional language | Draw numbers |
|---|---|---|
| C3a · T13 one-sided 15 EAO3RT | 15/4 | 104 |
| C3a · T13 one-sided 16 EAO3RT | 16/3 | 128 |
| C3a · T13 one-sided 16 EAO3RT | 16/4 | 72 |
| C3a · T13 one-sided 16 EAO3RT | 16/5 | 58, 110, 167, 194 |
| C3a · T13 one-sided 16 EIO3RT | 16/3 | 83 |
| C3a · T13 one-sided 16 EIO3RT | 16/4 | 70 |
| C3a · T13 one-sided 16 EIO3RT | 16/5 | 138 |
| C3b · Rejected simple converse E | 14/3 | 1, 8, 9, 10, 63, 67, 71, 130, 153, 158, 217, 221, 244 |
| C3b · Rejected simple converse E | 14/4 | 44, 53, 54, 59, 68, 73, 115, 149, 154, 180, 182, 217, 223, 232 |
| C3b · Rejected simple converse E | 14/5 | 18, 19, 30, 38, 47, 50, 69, 73, 75, 82, 86, 90, 100, 118, 129, 152, 162, 184, 189, 206, 209, 221, 222, 233, 238, 248 |
| C3b · Rejected simple converse I | 14/3 | 7, 21, 41, 61, 116, 125, 132, 135, 152, 173, 211, 218 |
| C3b · Rejected simple converse I | 14/4 | 47, 52, 55, 57, 60, 61, 117, 176, 199, 200, 204, 206, 220, 236, 237, 248 |
| C3b · Rejected simple converse I | 14/5 | 1, 16, 36, 41, 44, 51, 70, 74, 79, 89, 95, 108, 132, 150, 161, 171, 187, 188, 193, 226, 242 |
| C3c · O feedback EAO1 | 8/3 | 2, 9, 28, 44, 72, 120, 161, 176, 191, 194, 203, 232, 243, 245 |
| C3c · O feedback EAO1 | 8/4 | 2, 66, 134, 144, 163, 167, 196, 223, 234 |
| C3c · O feedback EAO1 | 8/5 | 4, 15, 21, 91, 108, 121, 176, 190, 238, 244 |
| C3c · O feedback EAO2 | 8/3 | 8, 20, 21, 50, 126, 128, 144, 156, 159, 164, 184, 187, 209, 236 |
| C3c · O feedback EAO2 | 8/4 | 6, 48, 57, 71, 78, 79, 83, 117, 132, 159, 229, 233 |
| C3c · O feedback EAO2 | 8/5 | 28, 41, 62, 65, 68, 74, 79, 84, 102, 103, 106, 107, 112, 125, 157, 161, 181, 186, 194, 198, 209, 212, 219, 240, 250 |
| C3c · O feedback EAO3 | 8/3 | 33, 57, 59, 64, 65, 80, 85, 107, 122, 130, 136, 152, 168, 177, 182, 201, 217, 220, 241 |
| C3c · O feedback EAO3 | 8/4 | 8, 35, 68, 95, 100, 131, 160, 204, 218, 250 |
| C3c · O feedback EAO3 | 8/5 | 5, 70, 88, 137, 180, 193, 201, 218, 231, 236 |
| C3c · O feedback EAO4 | 8/4 | 4, 61, 84, 107, 120, 140, 150, 162, 177, 200, 216, 227, 244, 246 |
| C3c · O feedback EAO4 | 8/5 | 11, 19, 25, 39, 55, 95, 105, 126, 162, 166, 173, 221, 225 |
| C3d · Contingency treated as weakening of necessity | 16/1 | 2, 13, 23, 28, 31, 40, 43, 45, 48, 61, 71, 74, 81, 92, 95, 104, 109, 110, 115, 116, 117, 127, 133, 134, 139, 142, 143, 145, 156, 157, 159, 188, 190, 193, 194, 199, 200, 205, 208, 212, 222, 223, 224, 226, 230, 246, 247, 249 |
| C3d · Contingency treated as weakening of necessity | 16/2 | 6, 17, 18, 20, 28, 31, 35, 39, 47, 55, 60, 63, 65, 71, 73, 80, 82, 84, 87, 92, 100, 101, 105, 109, 115, 118, 122, 123, 125, 126, 135, 139, 141, 142, 148, 150, 151, 155, 159, 161, 172, 179, 188, 191, 203, 207, 210, 222, 232, 234, 241, 244 |
| C3d · Contingency treated as weakening of necessity | 16/3 | 13, 52, 55, 60, 71, 77, 100, 103, 107, 114, 116, 120, 122, 152, 166, 176, 177, 185, 219, 223, 238, 239 |
| C3d · Contingency treated as weakening of necessity | 16/4 | 2, 11, 14, 26, 30, 33, 51, 57, 66, 69, 77, 96, 101, 102, 103, 108, 112, 116, 125, 130, 135, 143, 144, 146, 150, 161, 167, 169, 171, 172, 174, 175, 176, 177, 179, 195, 203, 211, 216, 217, 222, 227, 229, 230, 245 |
| C3d · Contingency treated as weakening of necessity | 16/5 | 5, 7, 10, 17, 19, 29, 30, 41, 42, 44, 45, 51, 52, 65, 72, 73, 76, 78, 85, 88, 91, 101, 103, 104, 119, 123, 128, 129, 133, 136, 139, 149, 154, 156, 161, 162, 169, 174, 177, 182, 189, 195, 197, 201, 208, 229, 233, 235, 240, 244, 248 |
| C3d · Contingency treated as weakening of plain assertion | 16/1 | 6, 9, 11, 14, 17, 18, 19, 22, 24, 26, 37, 39, 42, 44, 46, 56, 60, 66, 72, 78, 80, 83, 93, 94, 97, 98, 99, 100, 101, 106, 108, 112, 113, 114, 119, 121, 122, 124, 126, 130, 135, 138, 144, 147, 149, 150, 155, 160, 161, 162, 165, 179, 181, 183, 185, 186, 187, 189, 198, 207, 217, 219, 233, 238, 240, 243 |
| C3d · Contingency treated as weakening of plain assertion | 16/2 | 9, 10, 12, 14, 16, 21, 22, 25, 32, 37, 41, 42, 44, 46, 51, 58, 59, 66, 68, 69, 70, 75, 76, 83, 85, 86, 88, 90, 95, 104, 107, 119, 120, 121, 127, 136, 138, 140, 144, 145, 149, 154, 158, 168, 171, 174, 178, 182, 183, 186, 189, 194, 204, 211, 213, 215, 217, 220, 221, 223, 229, 239, 247 |
| C3d · Contingency treated as weakening of plain assertion | 16/3 | 5, 21, 51, 66, 89, 92, 93, 111, 117, 118, 124, 125, 130, 133, 139, 146, 148, 168, 175, 190, 221, 236, 242, 246, 247 |
| C3d · Contingency treated as weakening of plain assertion | 16/4 | 6, 20, 22, 31, 36, 39, 40, 41, 43, 48, 56, 63, 71, 79, 80, 104, 106, 107, 110, 113, 119, 141, 147, 152, 155, 159, 166, 182, 183, 188, 192, 205, 246, 248 |
| C3d · Contingency treated as weakening of plain assertion | 16/5 | 9, 14, 15, 31, 38, 46, 53, 56, 57, 71, 79, 81, 94, 95, 99, 108, 121, 125, 140, 141, 144, 150, 198, 205, 211, 213, 215, 230, 232, 241, 243, 245, 247, 250 |
| C3g · Camestres transposition ambiguity | 24/4 | 47, 107, 127, 163, 195 |
| C3g · Camestres transposition ambiguity | 24/5 | 11, 40, 75, 97, 129, 173, 194, 224 |
| C3h · Plain caption with no modal conclusion | 16/3 | 2, 12, 16, 24, 32, 41, 44, 47, 49, 65, 73, 87, 90, 112, 126, 137, 138, 150, 157, 194, 197, 204, 206, 211, 225, 232, 234, 244 |
| C3h · Plain caption with no modal conclusion | 16/4 | 7, 8, 53, 55, 97, 100, 121, 124, 151, 162, 181, 184, 185, 209, 226, 241, 247, 250 |
| C3h · Plain caption with no modal conclusion | 16/5 | 25, 40, 69, 122, 148, 153, 159, 166, 178, 180, 223 |
| Open · Unresolved 16 OAO3RT | 16/3 | 195, 202, 240 |
| Open · Unresolved 16 OAO3RT | 16/4 | 13, 163, 173 |
| Open · Unresolved 16 OAO3RT | 16/5 | 181 |
| T6 · T6 legend AEO2 | 8/3 | 18, 41, 91, 98, 108, 121, 167, 174, 202, 247 |
| T6 · T6 legend AEO2 | 8/4 | 18, 37, 73, 75, 109, 118, 127, 148, 154, 165, 176, 178, 210, 220, 235, 239, 243 |
| T6 · T6 legend AEO2 | 8/5 | 8, 9, 92, 93, 111, 149, 165, 167, 179, 195 |
| T6 · T6 legend AEO4 | 8/4 | 11, 45, 72, 90, 92, 121, 124, 161, 189, 238, 247 |
| T6 · T6 legend AEO4 | 8/5 | 22, 45, 54, 119, 131, 135, 156, 158, 203 |

</details>

<details>
<summary>Matter and form, typed enthymemes · late.py</summary>

| Case | Set / level / optional language | Draw numbers |
|---|---|---|
| C4a · XXI soundness sentence | 19/3 | 23 EMS+ESM, 24 ASM+IMS+ISM, 25 EMP+EPM, 27 APM, 60 EMP+EPM, 64 AMS+IMS+ISM, 123 AMP, 138 AMS+ASM+IMS+ISM, 146 EMP+EPM, 169 EMS+ESM, 190 AMP+IMP+IPM, 211 EMS+ESM+OSM, 213 APM+IMP+IPM, 236 OSM, 237 ASM+IMS+ISM, 240 AMS+IMS+ISM, 248 APM+IMP+IPM, 255 OMP, 257 APM, 263 EMP+EPM, 291 OSM, 332 EMP+EPM, 348 AMS+IMS+ISM, 364 AMP, 378 EMP+EPM+OMP, 380 EMP+EPM, 381 IMS+ISM, 389 EMS+ESM+OSM, 391 EMP+EPM, 407 OSM, 410 APM, 412 EMP+EPM, 439 EMP+EPM, 455 ASM+IMS+ISM, 490 EMP+EPM, 499 EMP+EPM, 525 ASM, 545 OMP, 574 EMP+EPM, 597 EMP+EPM, 598 EMS+ESM, 614 AMP, 639 APM+IMP+IPM, 651 OSM, 674 AMP, 677 ASM+IMS+ISM, 678 EMP+EPM, 680 EMP+EPM, 682 EMS+ESM+OSM, 686 APM, 692 EMS+ESM+OSM, 707 ASM+IMS+ISM, 711 EMS+ESM+OSM, 753 EMP+EPM+OMP, 762 EMP+EPM, 770 OMP, 780 AMS+IMS+ISM, 785 APM+IMP+IPM, 786 EMP+EPM+OMP, 790 AMP+IMP+IPM, 815 AMP, 863 EMP+EPM, 865 EMP+EPM, 904 ASM+IMS+ISM, 908 AMS+IMS+ISM, 920 EMP+EPM, 929 AMP, 961 ASM, 963 EMP+EPM, 976 AMS+IMS+ISM, 991 ASM |
| C4a · XXI soundness sentence | 19/4 | 16 OMP, 29 EMS+ESM+OSM, 41 AMS+IMS+ISM, 44 APM, 56 EMP+EPM+OMP, 84 OMP, 86 AMS, 91 APM, 93 EMP+EPM+OMP, 112 AMS+IMS+ISM, 114 AMS+ASM+IMS+ISM, 121 ASM+IMS+ISM, 130 AMP+IMP+IPM, 132 OMP, 150 APM+IMP+IPM, 163 EMS+ESM+OSM, 168 OSM, 173 EMP+EPM+OMP, 192 EMP+EPM+OMP, 194 EMP+EPM, 214 IMS+ISM, 217 APM+IMP+IPM, 237 ASM+IMS+ISM, 243 IMP+IPM, 305 AMP, 312 EMS+ESM+OSM, 356 AMS, 368 AMS+IMS+ISM, 370 EMS+ESM, 371 EMP+EPM, 399 EMP+EPM+OMP, 416 EMS+ESM+OSM, 430 AMP+APM+IMP+IPM, 434 AMS, 435 APM+IMP+IPM, 454 AMP, 468 APM, 472 EMP+EPM, 488 AMS, 507 EMP+EPM+OMP, 519 AMP+APM+IMP+IPM, 541 EMP+EPM, 553 EMP+EPM, 577 APM+IMP+IPM, 583 AMS+IMS+ISM, 594 OMP, 609 APM+IMP+IPM, 617 AMS+IMS+ISM, 644 ASM+IMS+ISM, 657 EMP+EPM, 662 ASM+IMS+ISM, 671 ASM, 673 ASM, 680 EMP+EPM+OMP, 768 OSM, 784 EMP+EPM, 792 AMS+ASM+IMS+ISM, 796 EMP+EPM, 814 EMP+EPM, 817 EMP+EPM+OMP, 820 AMS+IMS+ISM, 821 AMP+IMP+IPM, 824 ASM+IMS+ISM, 832 AMP+IMP+IPM, 865 AMP+IMP+IPM, 869 OMP, 877 EMP+EPM+OMP, 897 OSM, 905 ASM+IMS+ISM, 955 ASM+IMS+ISM, 965 ASM+IMS+ISM, 971 EMP+EPM+OMP, 982 EMS+ESM, 984 EMP+EPM, 987 EMP+EPM+OMP, 999 APM+IMP+IPM |
| C4a · XXI soundness sentence | 19/5 | 3 EMS+ESM+OSM, 13 IMP+IPM, 44 APM, 75 ASM+IMS+ISM, 88 EMP+EPM, 97 AMS+IMS+ISM, 119 OSM, 137 ASM+IMS+ISM, 144 ASM+IMS+ISM, 157 EMP+EPM, 166 OSM, 167 EMS+ESM, 171 EMS+ESM, 173 ASM, 194 EMP+EPM, 214 EMP+EPM+OMP, 227 EMP+EPM, 236 APM, 239 APM+IMP+IPM, 296 APM, 309 AMS+IMS+ISM, 311 AMP, 316 EMP+EPM, 324 EMP+EPM+OMP, 395 EMP+EPM+OMP, 410 APM, 414 EMP+EPM, 426 ASM+IMS+ISM, 427 EMS+ESM+OSM, 429 AMS+IMS+ISM, 442 ASM+IMS+ISM, 459 EMP+EPM+OMP, 461 APM+IMP+IPM, 480 OMP, 485 EMP+EPM+OMP, 507 APM, 510 AMP, 525 AMP, 557 EMP+EPM+OMP, 567 ASM+IMS+ISM, 590 AMP+IMP+IPM, 605 EMS+ESM, 625 EMP+EPM, 632 APM, 635 EMP+EPM, 657 ASM+IMS+ISM, 667 ASM+IMS+ISM, 690 EMP+EPM+OMP, 695 ASM+IMS+ISM, 728 AMS+ASM+IMS+ISM, 737 EMP+EPM, 762 EMP+EPM, 764 ASM, 796 ASM+IMS+ISM, 799 EMP+EPM, 800 ASM+IMS+ISM, 829 EMP+EPM+OMP, 844 EMP+EPM+OMP, 847 EMS+ESM+OSM, 854 EMS+ESM+OSM, 855 OSM, 902 APM, 922 EMP+EPM, 932 EMS+ESM |
| C4b · XIX truth feedback | 18/1 | 47, 126, 133, 519, 561, 578, 631, 684 |
| C4b · XIX truth feedback | 18/2 | 85, 450, 686, 724, 739, 961 |
| C4b · XIX truth feedback | 18/3 | 200, 574 |
| C4b · XIX truth feedback | 18/4 | 18, 104, 185, 262, 402, 407, 431, 773, 789, 862 |
| C4b · XIX truth feedback | 18/5 | 11, 74, 194, 234, 310, 913 |
| C4b · XIX verdict sound to unsound | 18/1 | 519 |
| C4b · XIX verdict sound to unsound | 18/2 | 85, 450, 961 |
| C4b · XIX verdict sound to unsound | 18/4 | 18, 104, 407 |
| C4b · XIX verdict sound to unsound | 18/5 | 234 |
| C4b · XIX verdict unsound to sound | 18/4 | 185 |
| P01 · XIX truth feedback | 18/1 | 39, 60, 110, 139, 166, 185, 190, 199, 237, 251, 279, 359, 407, 417, 437, 452, 517, 590, 716, 717, 733, 802, 868, 884, 951 |
| P01 · XIX truth feedback | 18/2 | 34, 127, 201, 207, 228, 327, 339, 347, 348, 349, 365, 426, 515, 550, 615, 632, 642, 680, 681, 692, 764, 771, 780, 786, 793, 804, 808, 905, 962, 963 |
| P01 · XIX truth feedback | 18/3 | 12, 59, 101, 130, 238, 411, 515, 624, 763, 867, 876, 885, 909, 974, 976 |
| P01 · XIX truth feedback | 18/4 | 59, 67, 168, 178, 186, 308, 310, 386, 417, 421, 469, 528, 537, 573, 626, 677, 726, 743, 798, 852, 872, 898, 902, 923, 954, 998, 999 |
| P01 · XIX truth feedback | 18/5 | 38, 96, 121, 146, 153, 209, 239, 314, 349, 371, 422, 584, 596, 633, 682, 693, 746, 808, 853, 908, 973 |
| P01 · XIX verdict sound to unsound | 18/1 | 110, 166, 279, 359, 417 |
| P01 · XIX verdict sound to unsound | 18/2 | 34, 201, 327, 365, 426, 515, 632, 764, 786, 808, 963 |
| P01 · XIX verdict sound to unsound | 18/3 | 12, 763, 876, 885, 909 |
| P01 · XIX verdict sound to unsound | 18/4 | 67, 168, 310, 417, 421, 528, 573, 726, 923 |
| P01 · XIX verdict sound to unsound | 18/5 | 96, 153, 239, 314, 349, 422, 596, 682, 746, 808, 853, 908 |
| P01 · XIX verdict unsound to sound | 18/2 | 228, 780, 962 |
| P01 · XIX verdict unsound to sound | 18/3 | 59 |
| P01 · XXI changed tacit truth | 19/4 | 93 EMP, 93 EPM, 194 EMP, 194 EPM, 269 AMS, 553 EMP, 553 EPM, 800 EMP, 800 EPM |
| P01 · XXI changed tacit truth | 19/5 | 3 EMS, 3 ESM, 239 APM, 590 AMP |

</details>

<details>
<summary>Recurring bank examples examined · late.py</summary>

| Case | Set / level / optional language | Draw numbers |
|---|---|---|
| C4e | 20/1 | 18, 36, 62, 89, 119, 134, 170, 192, 208, 223, 260, 284, 311, 351, 381 |
| C4e | 20/2 | 72, 145, 188, 228, 278, 293, 305, 342, 375 |
| C4e | 20/3 | 36, 200, 272 |
| C4f | 20/1 | 22, 84, 95, 125, 174, 300, 321, 332, 355 |
| C4f | 20/2 | 44, 75, 140, 155, 353, 391 |
| C4f | 20/3 | 73, 119, 292, 322, 361 |
| C4g | 20/1 | 2, 104, 153, 204, 248, 265, 276, 329 |
| C4g | 20/2 | 6, 169, 182, 236 |
| C4h | 19/2 | 28, 58, 112, 151, 191, 259, 280, 302, 372, 401, 462, 518, 555, 602, 640, 662, 701, 750, 777, 808, 837, 876, 935, 959, 999 |
| C4h | 19/3 | 35, 76, 131, 161, 198, 254, 361, 422, 444, 486, 580, 617, 664, 715, 755, 869, 896, 936, 974 |
| C4h | 19/4 | 1, 22, 51, 99, 134, 183, 206, 233, 260, 291, 337, 355, 393, 425, 458, 558, 636, 679, 734, 763, 794, 842, 862, 883, 921, 951, 980 |
| C4h | 19/5 | 47, 71, 127, 184, 226, 266, 320, 352, 381, 529, 559, 603, 658, 676, 701, 782, 851, 880, 921, 959, 999 |
| C4i | 21/1 | 22, 34, 70, 82, 98, 112, 135, 146, 162, 176, 203, 232, 243, 268, 307, 327, 338, 380, 400 |
| C4i | 21/2 | 22, 42, 95, 158, 199, 215, 245, 271, 333, 370 |
| C4i | 21/3 | 64, 144, 217, 259, 369, 387 |
| C4j | 25/3 | 93, 242 |
| C4j | 25/5 | 166, 242, 313, 362 |
| C4k | 26/1 | 10, 21, 46, 85, 114, 124, 133, 154, 217, 254, 268, 301, 308, 316, 326 |
| C4k | 26/2 | 21, 47, 71, 91, 131, 160, 189, 234, 350, 400 |
| C4k | 26/3 | 50, 89, 199, 223, 295 |
| C4k | 26/4 | 31, 97, 174, 218, 330 |
| C4k | 26/5 | 161, 227, 354 |
| C4l | 20/2 | 49, 79, 100, 189, 209, 226 |
| C4l | 20/3 | 112, 150, 337, 373 |
| C4l | 20/4 | 5, 64, 137, 151, 191, 207, 243, 308, 320, 347 |
| C4l | 20/5 | 81, 110, 174, 193, 227, 266, 304 |
| P02 | 21/5 | 77, 103, 182, 221, 255, 375, 395 |
| P03 | 21/1 | 4, 29, 40, 54, 67, 89, 102, 117, 128, 149, 164, 183, 205, 216, 250, 265, 276, 300, 312, 324, 351, 376 |
| P03 | 21/2 | 38, 61, 115, 136, 156, 186, 228, 298, 339, 351, 363, 381 |
| P03 | 21/3 | 22, 90, 113, 148, 191, 210, 257, 274, 296, 311, 322, 338, 381, 396 |
| P04 | 21/2 | 16, 52, 128, 279, 297, 341, 358, 375 |
| P04 | 21/3 | 38, 115, 145, 303, 333, 356 |
| P04 | 21/4 | 12, 52, 76, 94, 115, 154, 183, 262, 284, 304, 317, 335, 373, 390 |
| P04 | 21/5 | 95, 163, 248, 267, 362 |
| P05 | 21/2 | 13, 30, 46, 77, 101, 140, 165, 195, 251, 314, 368 |
| P05 | 21/3 | 44, 77, 112, 133, 185, 219, 237, 330 |
| P05 | 21/4 | 108, 185, 199, 241, 269, 288, 318, 353 |
| P05 | 21/5 | 140, 241, 257, 286, 313 |
| P07 | 21/2 | 10, 31, 135, 225, 260, 276, 317, 329, 347 |
| P07 | 21/3 | 3, 31, 43, 85, 135, 154, 179, 214, 230, 276, 288, 302, 363, 395 |
| P07 | 21/4 | 6, 27, 44, 57, 79, 99, 133, 144, 190, 249, 273, 296, 327, 339, 361, 392 |
| P07 | 21/5 | 12, 23, 49, 87, 121, 132, 144, 162, 220, 253, 265, 278, 337, 384, 399 |
| P10a | 20/1 | 44, 88, 185, 221, 253, 267, 281 |
| P10a | 20/2 | 8, 23, 40, 134, 166, 194, 306, 386 |
| P10a | 20/3 | 236, 284, 343 |
| P10b | 20/2 | 61, 73, 99, 123, 243, 383 |
| P10b | 20/3 | 124, 138, 209, 374 |
| P10b | 20/4 | 109, 130, 248, 324, 342 |
| P10b | 20/5 | 58, 86, 139, 225, 264, 277, 296 |
| P11 | 20/1 | 13, 39, 92, 144, 156, 219, 235, 272, 297, 326, 387 |
| P11 | 20/2 | 36, 150, 177, 212, 320, 398 |
| P11 | 20/3 | 205, 299 |
| P12 | 20/2 | 76, 87, 180, 270, 286, 325, 354 |
| P12 | 20/3 | 106, 206, 259, 310, 333 |
| P12 | 20/4 | 19, 36, 100, 118, 155, 171, 184, 200, 253, 291, 316, 327, 366 |
| P12 | 20/5 | 17, 137, 190, 218, 232, 339, 363, 381 |
| P13 | 21/3 | 124, 139, 201, 281, 304, 344, 357, 376, 393 |
| P13 | 21/4 | 36, 49, 60, 93, 106, 146, 222, 259, 289, 305, 350, 365 |
| P13 | 21/5 | 5, 17, 185, 215, 244 |
| P14 | 21/5 | 48, 137, 187, 207, 235, 323, 355, 374, 396 |
| P15 | 20/5 | 16, 35, 74, 108, 167, 183, 233, 293, 321, 353 |
| P16 | 19/3 | 10, 43, 81, 111, 218, 274, 317, 349, 401, 424, 492, 516, 546, 587, 634, 661, 698, 789, 821, 841, 881, 909, 940 |
| P16 | 19/4 | 19, 39, 82, 118, 162, 189, 210, 276, 308, 357, 383, 418, 465, 517, 536, 596, 647, 683, 737, 807, 856, 927, 995 |
| P16 | 19/5 | 36, 57, 84, 115, 145, 176, 207, 246, 286, 340, 374, 419, 455, 494, 518, 543, 587, 665, 699, 739, 773, 801, 843, 870, 950, 976 |
| P17 | 21/2 | 1, 36, 84, 119, 138, 177, 220, 254, 286, 305, 316, 385, 396 |
| P17 | 21/3 | 27, 65, 212, 258 |
| P17 | 21/4 | 7, 41, 97, 159, 209, 244 |
| P17 | 21/5 | 88, 100, 117, 129, 174, 260, 273, 292, 335, 356 |
| P18 | 19/1 | 4, 20, 25, 34, 48, 69, 85, 110, 128, 155, 176, 178, 205, 211, 220, 244, 256, 282, 308, 315, 326, 348, 353, 372, 383, 395, 407, 429, 450, 478, 494, 529, 555, 574, 583, 591, 598, 604, 610, 618, 641, 649, 666, 680, 686, 702, 704, 732, 739, 766, 775, 792, 802, 809, 816, 821, 843, 857, 871, 877, 904, 909, 929, 939, 968, 991 |
| P18 | 19/2 | 20, 53, 79, 148, 167, 187, 214, 258, 306, 374, 414, 431, 502, 579, 638, 670, 742, 787, 821, 848, 883, 909, 938, 965, 997 |
| P18 | 19/3 | 16, 53, 85, 109, 132, 154, 193, 264, 278, 312, 342, 442, 542, 582, 668, 729, 767, 800, 875 |
| P19 | 19/3 | 84, 118, 162, 222, 276, 326, 360, 383, 469, 557, 608, 650, 722, 814, 833, 887, 930, 972, 995 |
| P19 | 19/4 | 32, 75, 140, 175, 198, 265, 293, 322, 348, 388, 446, 479, 523, 548, 579, 613, 660, 699, 748, 843, 880, 898, 926, 969 |
| P19 | 19/5 | 9, 39, 66, 126, 148, 183, 220, 265, 287, 367, 392, 423, 495, 601, 649, 670, 704, 746, 797, 830, 866, 898, 918, 987 |

</details>

P10a is the geometry item and P10b the item about fever. In C4a, codes joined by + are separate accepted premises on the same question. For example, AMP means “All M are P.” The open and source cases are included for checking only.
