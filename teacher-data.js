'use strict';
/* Verbatim exercise metadata and opening teacher-page cards extracted from index.html (Ars Logica). */
window.TEACHER_SETS = [
  {
    "id": 1,
    "title": "The Predicables",
    "desc": "The five ways a general term can be said of a subject, after Porphyry: genus and species, the difference that makes a species, the property that follows from a thing’s nature, and the accident that merely happens to be true of it. We name the predicable in each statement, and we learn why “genus” and “species” are relative terms, and how a property differs from an accident.",
    "instr": "The five predicables."
  },
  {
    "id": 2,
    "title": "The Categories",
    "desc": "The ten highest kinds under which anything that can be said of a thing falls, after Aristotle and St. Thomas: substance, and the nine accidents (quantity, quality, relation, action, passion, when, where, posture, and having). We place each predicate in its category and learn St. Thomas’s account of how the nine follow from their different relations to substance.",
    "instr": "The ten categories."
  },
  {
    "id": 3,
    "title": "Division",
    "desc": "Division leads to definition: a general kind is divided by differences until a single species is left. Each question shows one rule (the members must cover the whole, must not overlap, must each actually belong to the whole, and must be sorted on a single basis), and the four kinds (logical, integral, by powers, accidental) are taught alongside.",
    "instr": "Division."
  },
  {
    "id": 4,
    "title": "Definition",
    "desc": "We learn the rules of definition by using them. Each question shows one rule (exact fit, clarity, no circle, saying what a thing is rather than what it is not, and brevity) and asks which everyday definition breaks or keeps it. The four kinds (nominal, essential, descriptive, causal) are taught the same way.",
    "instr": "Definition."
  },
  {
    "id": 27,
    "title": "The Categorical Proposition",
    "desc": "Every simple categorical proposition has a quality (affirmative or negative) and a quantity (universal or particular), giving the four forms A, E, I, and O, and each form distributes its subject, its predicate, both, or neither. We identify quality, quantity, form, and distribution in standard propositions and in the turns of ordinary speech.",
    "instr": "Quality, quantity, form, and distribution."
  },
  {
    "id": 5,
    "title": "Diagramming Propositions",
    "desc": "We picture single propositions on a Venn diagram, shading what they declare empty and placing an × in the region a particular proposition marks. Later in each round, two premises are diagrammed together on three circles.",
    "instr": "Diagram exactly what the proposition asserts, then submit."
  },
  {
    "id": 6,
    "title": "Opposition, Equipollence, and Conversion",
    "desc": "John of St. Thomas treats opposition, equipollence, and conversion as properties of the proposition, and not as a separate kind of inference. We judge what truth or falsity the square carries from one proposition to another, and we give the contradictory, the equipollent, the converse, the obverse, or the contrapositive in standard form. Obversion is practiced with them. Later logicians call these properties “immediate inferences.” The truth values assigned here are those of the traditional reading of the square; on the modern reading only the contradictory would be determined.",
    "instr": "Type the result in standard form, or “none.”"
  },
  {
    "id": 7,
    "title": "The Modal Propositions",
    "desc": "John of St. Thomas counts four modes: necessary, impossible, possible, and contingent. In this course the contingent is what can be, and can also not be. We judge equipollences (whether two expressions have the same force and the same corner of the square, as when we ask whether “not possible that not” comes to “necessary”), the modal square, and the composite and divided senses (whether the seated man may walk).",
    "instr": "The modes of propositions."
  },
  {
    "id": 8,
    "title": "Diagramming Syllogisms",
    "desc": "We diagram a whole valid syllogism on three circles: we shade the universal premises, place the ×s, and, where the drawing of the conclusion needs the existence of a term, place the import mark ⊗. We use Venn diagrams because they let us see what the premises assert and whether the conclusion is already contained in them, and in Exercises IX through XII, XVII, and XIX, and in the categorical arguments of XVI and XXI, the answer is illustrated with a diagram of the correct analysis. Shading declares a region empty; an × marks a region (for I, that something is there); a ⊗ declares that something is there because an affirmative universal premise asserts that its subject exists, not because of a particular premise.",
    "instr": "Diagram the full syllogism, then submit."
  },
  {
    "id": 9,
    "title": "Syllogistic Form in the Abstract",
    "desc": "We judge whether a syllogism in schematic letters is valid, considering its form alone. Capital letters are general terms; lower-case letters are singular terms.",
    "instr": "Is the following syllogism valid or invalid?"
  },
  {
    "id": 10,
    "title": "Syllogistic Form in the Concrete",
    "desc": "We judge the validity of syllogisms stated in ordinary English terms, general or singular. Validity depends on the form alone, whether the premises are true or false.",
    "instr": "Is the following syllogism valid or invalid? Judge the form of the reasoning."
  },
  {
    "id": 11,
    "title": "Drawing the Conclusion",
    "desc": "Two premises are given in standard form, and we type the conclusion that follows, or “none” if nothing follows.",
    "instr": "What conclusion, if any, follows from these premises?"
  },
  {
    "id": 12,
    "title": "The Conjunctive and Disjunctive Syllogism",
    "desc": "There are two forms, the conjunctive (“not both”) and the disjunctive (“either … or”). The conjunctive concludes only in the mood that denies by affirming (modus ponendo tollens). The disjunctive concludes in the mood that affirms by denying (modus tollendo ponens), and in the mood that denies by affirming only when it is strict (“but not both”). So we must note which marker the premise uses.",
    "instr": "Is this syllogism valid or invalid?"
  },
  {
    "id": 13,
    "title": "The Hypothetical Syllogism",
    "desc": "The conditional has two lawful moods, the mood that affirms by affirming (modus ponendo ponens) and the mood that denies by denying (modus tollendo tollens). We judge whether each argument keeps one of them or commits one of the two fallacies, affirming the consequent and denying the antecedent.",
    "instr": "Is this hypothetical syllogism valid or invalid?"
  },
  {
    "id": 14,
    "title": "The Mixed Consequence",
    "desc": "Conditional, conjunctive, and disjunctive premises are mixed in one exercise. We type the conclusion that follows about the subject, or “none” if the mood is fallacious.",
    "instr": "What follows, if anything, from these premises?"
  },
  {
    "id": 15,
    "title": "Arguments in Ordinary Speech",
    "desc": "Arguments of every kind (categorical, conditional, conjunctive, disjunctive, and modal) are stated in ordinary English, not in standard form. We find the syllogism in each and judge its validity.",
    "instr": "Is the argument below a valid syllogism?"
  },
  {
    "id": 16,
    "title": "The Modal Syllogism",
    "desc": "A modal syllogism has premises that are necessary, assertoric, or contingent. In quality and quantity the conclusion follows the weaker premise; in mode the course follows Aristotle, so that in the first figure a necessary major premise with a plain minor premise gives a necessary conclusion.",
    "instr": "In what mode, if any, does the conclusion follow?"
  },
  {
    "id": 17,
    "title": "The Chain of Syllogisms",
    "desc": "A chain of syllogisms (a polysyllogism) links several syllogisms, so that each conclusion becomes a premise of the next. We follow the reasoning link by link and judge whether the whole chain holds, since one invalid link makes the whole chain invalid. The terms are schematic letters, and there are no diagrams.",
    "instr": "Is the whole chain valid, or does some link fail?",
    "gain": 25,
    "loss": 15
  },
  {
    "id": 18,
    "title": "The Matter and the Form",
    "desc": "Arguments drawn from four matters: the everyday world of living things and things made, judged by ordinary knowledge; classical mathematics after Euclid; the doctrine of virtue after Aristotle and St. Thomas; and the soul and living things after De Anima. We judge the form (is it valid?) and the matter (are the premises in fact true?), and so whether the argument proves its conclusion. Technical terms are defined above the argument.",
    "instr": "Is the argument valid in form, and are its premises in fact true?"
  },
  {
    "id": 19,
    "title": "The Enthymeme",
    "desc": "An enthymeme is a syllogism with a premise left unsaid, and the unsaid premise is often where an argument is weakest. We supply the tacit premise in standard form (or “none,” when nothing can complete it), and we weigh examples ancient and modern, from Aristotle, Plato, Descartes, and St. Thomas to the arguments of the street, the field, and the market, asking what is being taken for granted.",
    "instr": "Supply what is missing, or name what is assumed."
  },
  {
    "id": 20,
    "title": "Dialectic",
    "desc": "Dialectic reasons from what is granted rather than from what is proved. The probable, says the tradition, is what seems so to everyone, or to most, or to the wise, and dialectic reaches a reasoned opinion, not a proof. The Topics teaches the art of finding an argument, not only of judging one: given something to be shown, we learn which of the twelve places will supply it, and what maxim the argument will depend on. Then we judge what standing a premise has before we offer it, and we answer an objection as the schools did, by distinguishing the term, denying the premise, or granting the premises and denying the consequence; and when the objection is simply sound, we concede it and state the thesis again more narrowly.",
    "instr": "Dialectic."
  },
  {
    "id": 21,
    "title": "The Fallacies",
    "desc": "A fallacy is an argument that looks sound and is not. We study the fallacies after De fallaciis, a treatise attributed to St. Thomas, and Aristotle’s Sophistical Refutations. Six fallacies come from the words and seven from outside them; every one has two causes: what makes it look sound, and what makes it fail. We name the fallacy, its two causes, and the answer to it, and we find the false rule the argument depends on.",
    "instr": "The fallacies."
  },
  {
    "id": 22,
    "title": "Supposition",
    "desc": "What a term stands for in a proposition: the word itself, the nature as known, or the individuals, and among the individuals one, one or another, each, some without any in particular, or all together. This set of questions asks you to name the supposition of a marked term, to judge whether a proposition is true when its subject stands for nothing, or to find the argument that fails because a term stands for one thing in one premise and something else in another.",
    "instr": "Supposition."
  },
  {
    "id": 23,
    "title": "Compound and Exponible Propositions",
    "desc": "Propositions made of propositions, joined by “and,” “or,” “not both,” “if,” and “because,” and the propositions that look simple but contain “only,” “except,” or “as.” We name the kind, say when it is true, give its contradictory, and resolve the exponibles into the propositions they contain.",
    "instr": "Compound propositions."
  },
  {
    "id": 24,
    "title": "Figures, Moods, and Reduction",
    "desc": "The syllogisms are given in schematic letters. We name the figure and the mood (the letters first, the Latin name after), the mood of the first figure to which an imperfect mood is reduced, and the operations its name prescribes: simple conversion, conversion by limitation, transposition, or reduction to the impossible.",
    "instr": "Figures, moods, and reduction."
  },
  {
    "id": 25,
    "title": "Compound Arguments",
    "desc": "The epicheirema, the polysyllogism, the Aristotelian and the Goclenian sorites, the dilemma, and the disjunctive syllogism. A dilemma is simple when its conclusion is one proposition and complex when its conclusion is itself a disjunction; it is constructive when it posits the antecedents and destructive when it removes the consequents. We name the kind of argument, judge whether a dilemma holds and how it may be answered, and test whether a sorites keeps its rules.",
    "instr": "Compound arguments."
  },
  {
    "id": 26,
    "title": "Demonstration",
    "desc": "Here arguments are judged as science. We tell a demonstration of the reasoned fact, through the proper cause, from a demonstration of the fact, through an effect or a remote cause, and from an argument that is only probable; we say in which way a predicate belongs to its subject; and we find why a proof falls short of demonstration.",
    "instr": "Demonstration."
  }
];
window.TEACHER_GROUPS = [
  {
    "key": "act1",
    "kicker": "The First Act of the Mind",
    "title": "Simple Apprehension",
    "gloss": "To grasp what a thing is: the five predicables, the ten categories, the division that lays out a kind’s members, the definition that unfolds an essence, and the supposition of terms.",
    "ids": [
      1,
      2,
      3,
      4,
      22
    ]
  },
  {
    "key": "act2",
    "kicker": "The Second Act of the Mind",
    "title": "Judgment",
    "gloss": "The proposition: its quality, quantity, form, and distribution; pictured on circles, turned by opposition, equipollence, and conversion across the square, clothed in the modes, and compounded.",
    "ids": [
      27,
      5,
      6,
      7,
      23
    ]
  },
  {
    "key": "act3-rat",
    "kicker": "The Third Act of the Mind · Reasoning",
    "title": "Ratiocinatio · The Work of Reason",
    "gloss": "The syllogism judged and drawn: categorical, conjunctive and disjunctive, conditional, modal, chained, reduced across the figures, and compound.",
    "ids": [
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      24,
      25
    ]
  },
  {
    "key": "act3-sci",
    "kicker": "The Third Act of the Mind · Reasoning",
    "title": "From Common Speech to Science",
    "gloss": "Demonstration, where true premises in valid form yield science; dialectic, reasoning from what is probable; and the enthymeme of rhetoric.",
    "ids": [
      18,
      26,
      20,
      19
    ]
  },
  {
    "key": "fallacies",
    "kicker": "Errors of Reasoning",
    "title": "Sophistica · The Detection of Fallacy",
    "gloss": "A fallacy is an argument that looks sound and is not. Each fallacy has two causes: what makes it look sound, and what makes it fail. Six fallacies come from the words and seven from outside them.",
    "ids": [
      21
    ]
  }
];
window.TEACHER_OPENING_PAGES = [
  {
    "id": "page-1",
    "num": "Page 1 of 2",
    "title": "Logic and the First Act",
    "subtitle": "Simple apprehension: terms, the five predicables, the ten categories, division, and definition",
    "cards": [
      {
        "h": "<p><strong>What is Logic?</strong></p><p class=\"ini ini-M\">Man is the rational animal. Reason is his defining faculty, and every human act, so far as it is well directed, is directed by reason. Reason can be exercised with more or less skill, and the art that governs its exercise is logic; so the tradition defines logic simply as <em>the art of reasoning well</em>. St. Thomas says the same thing more fully in the proem to his commentary on the <em>Posterior Analytics</em>: logic is the art that directs the very act of reason, so that a man may proceed in that act in order, with ease, and without error.</p><p>Logic is therefore not merely the study of precise arguments, or of statements and inferences written in symbols, as is sometimes thought. It directs all the ways we use reason to arrive at truth: proof and demonstration, probable argument, rhetoric, the proposing of plausible explanations, and the guarding against errors in reasoning. It also includes how we make definitions, how we classify things, and how we come to know things from experience and by comparison with other things; and it serves the reasoning by which prudence decides how to act in accord with the truth.</p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); Timothy Kearns, “Outline and Synopsis of Accounts of Logic in the Western Tradition”; St. Thomas Aquinas, commentary on the <i>Posterior Analytics</i>, proem, and <i>Summa theologiae</i> II-II, q. 2, a. 1, and I-II, q. 90, a. 1, ad 2; John of St. Thomas, <i>Outlines of Formal Logic</i>, trans. Francis C. Wade (Marquette University Press, 1955); Aristotle, the <i>Organon</i>; Jacques Maritain, <i>Formal Logic</i>, trans. Imelda Choquette (Sheed &amp; Ward, 1937).",
        "from": "What is Logic? · Card 1"
      },
      {
        "h": "<p><strong>What the first act is.</strong> The first act of the mind is <em>simple apprehension</em>: the grasp of what a thing is, without affirming or denying anything about it. When we think “man” or “snow,” we have only the beginning of a truth, because nothing is yet asserted, and so nothing is yet true or false. St. Thomas assigns the study of this act to Aristotle’s <em>Categories</em>, because by it the mind conceives what a thing is.</p><p>The tradition takes the word “thing” (Latin <em>res</em>) very broadly. Informally, a thing is anything we can speak about, anything that could answer the question “What are you talking about?”: a color, an attitude, a thought, an animal, a species of animal, a rock, a cloud, or an association of lawyers.</p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); Timothy Kearns, “Outline and Synopsis of Accounts of Logic in the Western Tradition”; St. Thomas Aquinas, commentary on the <i>Posterior Analytics</i>, proem, and commentary on the <i>De interpretatione</i>, bk. I, lect. 2; John of St. Thomas, <i>Outlines of Formal Logic</i>, trans. Francis C. Wade (Marquette University Press, 1955); Aristotle, <i>Categories</i>; Jacques Maritain, <i>Formal Logic</i>, trans. Imelda Choquette (Sheed &amp; Ward, 1937).",
        "from": "The First Act: Simple Apprehension · Card 1"
      },
      {
        "h": "<p><strong>The five predicables.</strong> Porphyry, a third-century Neoplatonist, set out in his introduction to Aristotle’s <em>Categories</em> the five ways in which a universal term can be said of a subject: genus, species, difference, property, and accident. Each question asks which of these a predicate is in relation to its subject. The same predicate can be a different predicable of a different subject, so the question always concerns this predicate said of this subject.</p><p>The <strong>genus</strong> is said of many things that differ in species, and it answers the question “What is it?” with the wider nature, as “animal” is said of man and of the horse. The <strong>species</strong> is said of many things that differ only in number, that is, of individuals, and it answers the same question completely: Socrates is a man, and Fido is a dog. The <strong>difference</strong> (differentia) divides the genus and makes the species; it answers the question “What sort of thing is it, in its very nature?” (<em>quale quid</em>), as “rational” divides animal and makes man.</p><p>The <strong>property</strong> (proprium) is no part of what the thing is, but it follows from what the thing is, and it belongs to every member of the species, to that species alone, and always; so the power to laugh is a property of man. The <strong>accident</strong> is what a subject may have or lack while it remains the same thing, as Socrates may be pale or tanned. An accident is either separable, as sitting is, or inseparable, as the blackness of a raven is; but even an inseparable accident is no part of what the subject is, since being a raven does not consist in being black.</p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); John A. Oesterle, <i>Logic: The Art of Defining and Reasoning</i>, 2nd ed. (Prentice-Hall, 1963).",
        "from": "Before Exercise I · The Predicables"
      },
      {
        "h": "<p><strong>Substance and the nine accidents.</strong> Aristotle sets out ten categories, the highest kinds under which anything said of a thing falls: substance, quantity, quality, relation, action, passion, when, where, posture, and having. Each question asks under which category a predicate falls. <strong>Substance</strong> is what exists in its own right and not in another. The other nine are accidents, which exist only in a substance or affect it, and so every other category depends on substance.</p><p>Aristotle distinguishes two senses of substance (<em>Categories</em> 5). Primary substance is the individual, such as this man or this horse, and it is neither said of a subject nor present in one. Secondary substance is the species or genus to which the individual belongs, such as man or animal, and it is said of a subject but is present in none, since “man” is said of Socrates. The mark most proper to substance is that one and the same substance can receive contraries through its own change: the same man is pale at one time and dark at another, whereas one and the same color cannot be both white and black. Substance itself has no contrary, and it does not admit of more and less.</p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); John A. Oesterle, <i>Logic: The Art of Defining and Reasoning</i>, 2nd ed. (Prentice-Hall, 1963); St. Thomas Aquinas, commentary on the <i>Metaphysics</i>, bk. V, lect. 9; Aristotle, <i>Categories</i> 5.",
        "from": "Before Exercise II · The Categories"
      },
      {
        "h": "<p><strong>What division is, and its kinds.</strong> John of St. Thomas, a seventeenth-century Dominican commentator on St. Thomas, defines division as “a statement that distributes a thing into its members or a term into its meanings” (<em>Summulae</em>, bk. II, ch. 4). Each question gives divisions of a whole into its members and asks which keeps or breaks a rule, or which kind of division one of them is. Division leads to definition, since a genus is divided by differences until a single species is reached.</p><p>Because there are different kinds of whole, there are different kinds of division, and the exercise names four. A <strong>logical division</strong> divides a genus into its species, which are marked off from one another by opposed differences, as animals are divided into the rational and the irrational, or musical instruments into strings, winds, and percussion. An <strong>integral division</strong> divides a whole into the parts that make it up, and none of these parts is called by the name of the whole; so a book is divided into its chapters, and no chapter is a book. A <strong>division by powers</strong> divides a soul, or one of its powers, according to what it is able to do, as the soul is divided into its power to know and its power to desire, or prudence into taking counsel, judging, and commanding. An <strong>accidental division</strong> sorts a subject by features it can gain or lose without becoming a different thing, as apples are divided into the ripe and the unripe.</p><p>Logical division is not the same as <strong>essential division</strong>, which divides an essence into its parts, as man is divided into body and soul, or into animal and rational. A division by powers is not an integral division either: a paw is a bodily part, not a power of the soul.</p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); John of St. Thomas, <i>Outlines of Formal Logic</i>, trans. Francis C. Wade (Marquette University Press, 1955); John A. Oesterle, <i>Logic: The Art of Defining and Reasoning</i>, 2nd ed. (Prentice-Hall, 1963).",
        "from": "Before Exercise III · Division"
      },
      {
        "h": "<p><strong>The four kinds of definition.</strong> A definition, as John of St. Thomas, a seventeenth-century Dominican commentator on St. Thomas, puts it, is “a sentence that sets forth the nature of a thing or the meaning of a term” (<em>Summulae</em>, bk. II, ch. 3). Each question gives definitions and asks which keeps or breaks a rule, or which kind of definition one of them is. The tradition distinguishes four kinds.</p><p>The <strong>nominal</strong> definition gives what the name means, as “philosopher” means a lover of wisdom. Aristotle puts it first, because we cannot ask what a thing is until we know what its name refers to. The <strong>essential</strong> definition says what the thing is, by its nearest genus and the difference that marks it off from everything else in that genus: man is a rational animal. The <strong>descriptive</strong> definition picks the thing out by a property or by a telltale feature, without saying what it is: man is the animal that can laugh, and the bee is the insect that makes honey. The <strong>causal</strong> definition identifies the thing through its outside causes, that is, by what made it or by what it is for: a clock is an instrument made to measure time, and a scar is the mark left by a healed wound.</p><p>A definition by matter and form is not a causal definition, although matter and form are causes, because they are inside the thing rather than outside it. John of St. Thomas counts it as a kind of essential definition, which he calls the physical definition.</p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); John of St. Thomas, <i>Outlines of Formal Logic</i>, trans. Francis C. Wade (Marquette University Press, 1955); John A. Oesterle, <i>Logic: The Art of Defining and Reasoning</i>, 2nd ed. (Prentice-Hall, 1963); Jacques Maritain, <i>Formal Logic</i>, trans. Imelda Choquette (Sheed &amp; Ward, 1937).",
        "from": "Before Exercise IV · Definition"
      }
    ]
  },
  {
    "id": "page-2",
    "num": "Page 2 of 2",
    "title": "The Second and Third Acts",
    "subtitle": "Judgment and reasoning: propositions, opposition and conversion, and the syllogism",
    "cards": [
      {
        "h": "<p><strong>Composing and dividing.</strong> The second act of the mind affirms or denies one thing of another. The tradition calls this act <em>composing and dividing</em>: to affirm is to compose, joining a predicate to a subject (“snow is white”), and to deny is to divide, holding them apart (“no stone is alive”). St. Thomas says that in this act of the intellect the true and the false are present for the first time, and he assigns its study to Aristotle’s <em>De interpretatione</em>.</p><p>The act of the mind is the <strong>judgment</strong>; its expression in words is the <strong>proposition</strong>.</p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); Timothy Kearns, “Outline and Synopsis of Accounts of Logic in the Western Tradition”; St. Thomas Aquinas, commentary on the <i>Posterior Analytics</i>, proem; John of St. Thomas, <i>Outlines of Formal Logic</i>, trans. Francis C. Wade (Marquette University Press, 1955); Aristotle, <i>De interpretatione</i> and <i>Metaphysics</i> IV.7; Jacques Maritain, <i>Formal Logic</i>, trans. Imelda Choquette (Sheed &amp; Ward, 1937).",
        "from": "The Second Act: Judgment · Card 1"
      },
      {
        "h": "<p><strong>The proposition.</strong> A proposition is a sentence that is true or false; more fully, it is “a complete discourse signifying the true or the false” (Jacques Maritain, <i>Formal Logic</i>). Not every sentence is a proposition. A command (“Shut the door”), a question (“Is it raining?”), or a wish (“May you be well”) is neither true nor false, so none of these is a proposition.</p><p>Every simple proposition has three parts: the <strong>subject</strong>, of which something is said; the <strong>predicate</strong>, which is said of it; and the <strong>copula</strong> “is” (or “is not”), which joins or separates them. In “Every man is mortal,” the subject is “man,” the predicate is “mortal,” and the copula is “is.”</p>",
        "src": "",
        "from": "The Second Act: Judgment · Card 2"
      },
      {
        "h": "<p><strong>Quality and quantity.</strong> Each simple categorical proposition has a quality and a quantity. Its <strong>quality</strong> is affirmative or negative, according as it affirms or denies the predicate of the subject. Its <strong>quantity</strong> is universal or particular, according as it speaks of every member of the subject (“all,” “no”) or only of some (“some”).</p><p>A singular proposition, such as “Socrates is wise,” has a single individual as its subject. Because it speaks of the whole of its subject, it is treated in the syllogism as universal.</p><p>A proposition with no sign of quantity, such as “Man is mortal,” is <strong>indefinite</strong>, and its quantity is judged by its <strong>matter</strong>, that is, by how the predicate is related to the subject. In <strong>necessary</strong> matter, where the predicate belongs to the subject by what the subject is, it is taken as universal: “Man is mortal” means every man. In <strong>contingent</strong> matter, where the predicate may belong or not, it is taken as particular: “Man is wise” means some man. In <strong>impossible</strong> matter, where the predicate cannot belong, the affirmative is false and the negative true universally: “Man is a stone” is false of every man.</p>",
        "src": "",
        "from": "The Second Act: Judgment · Card 3"
      },
      {
        "h": "<p><strong>The four forms: A, E, I, O.</strong> Quality and quantity together give four forms, which the tradition names with the vowels of the Latin <em>affirmo</em> (“I affirm”) and <em>nego</em> (“I deny”):</p><p><strong>A</strong>, the universal affirmative: All S are P.<br><strong>E</strong>, the universal negative: No S are P.<br><strong>I</strong>, the particular affirmative: Some S are P.<br><strong>O</strong>, the particular negative: Some S are not P.</p><p>These four are not an arbitrary choice. They relate two general terms in the simplest ways possible, and so the study of them shows the basic structure of the assertions and denials we make in demonstration.</p>",
        "src": "",
        "from": "The Second Act: Judgment · Card 4"
      },
      {
        "h": "<p><strong>Properties of the proposition.</strong> John of St. Thomas, a seventeenth-century Dominican commentator on St. Thomas, treats these in the <em>Summulae</em> (the first part of the <em>Ars Logica</em>) as properties of the whole proposition, and not as a separate kind of inference. In book II, chapter 9, he says that the properties that follow the whole proposition are three: opposition, conversion, and equipollence. They hold between propositions that have the same terms. Later logicians call these properties “immediate inferences.”</p><p><strong>Opposition</strong> is, as he defines it, “the affirmation and negation of the same thing concerning the same thing.” The species are contradictories, contraries, and subcontraries. Contradictories are never both true and never both false. Contraries are never both true, though both can be false when the matter is contingent. Subcontraries are never both false, though both can be true. Subalternation, between the universal and the particular of the same quality, is not properly opposition, except relatively, as he notes. The square of opposition nevertheless sets it out with the other three, and the exercise asks about it.</p><p>Some questions suppose that one proposition is true or false and ask whether a second, with the same terms, is true, false, or undetermined. <strong>Contradictories</strong> (A and O, E and I) always take opposite truth values: if “All S are P” is true, “Some S are not P” is false, and if it is false, “Some S are not P” is true. <strong>Contraries</strong> (A and E) cannot both be true, but they can both be false; so if one is true the other is false, but if one is false the other is undetermined. <strong>Subcontraries</strong> (I and O) cannot both be false, but they can both be true; so if one is false the other is true, but if one is true the other is undetermined. In <strong>subalternation</strong> (A and I, E and O), truth descends from the universal to the particular, and falsity ascends from the particular to the universal. If “All S are P” is true, “Some S are P” is true, because an affirmative carries existential import and so supplies the existence that “some” requires; if “Some S are P” is false, “All S are P” is false. A false universal leaves its particular undetermined, and a true particular leaves its universal undetermined. Wherever the square forbids nothing, the answer is “undetermined.” The Square of Opposition, in the Study section, sets out these relations for any pair of terms.</p><p><strong>Equipollence</strong> is the equivalence of opposed propositions, that is, their having the same meaning, brought about by changing the place of a negative particle. A negative placed before one of two contradictories makes them equipollent, provided it negates and does not merely make a term indefinite. So “Not every man argues” has the same meaning as “Some man does not argue,” and “Not some man does not argue” has the same meaning as “Every man argues.” A negative placed after the subject and before the copula makes contraries equipollent, where the distribution is complete. So “Every man does not run” has the same meaning as “No man runs,” and “No man does not run” has the same meaning as “Every man runs.” A negative placed both before and after makes subalterns equipollent. So “Not every man does not argue” has the same meaning as “Some man argues.” The verse is <em>Prae Contradic, Post Contra, Prae postque Subalter.</em> Subcontraries have no equipollent by these placements. A negative before a particular makes a universal, which is the contradictory and not an equipollent of the other particular. A negative after a particular affirmative only makes that particular negative, and a second negative after the negative is a useless repetition.</p><p><strong>Conversion</strong> is “the change of the extremes of a proposition from the subject into the predicate and the predicate into the subject, while the quality and the truth remain the same.” There are three kinds: simple, or mutual; accidental, or nonmutual; and by contraposition. Simple conversion keeps the quantity, and it belongs to E and to I. “No man is a stone” therefore gives “No stone is a man,” and “Some man is white” gives “Some white thing is a man.” Accidental conversion changes the quantity. “Every man is an animal” does not give “Every animal is a man,” but “Some animal is a man.” E, which converts simply, can also convert accidentally. Conversion by contraposition exchanges the terms and changes them from determinate to indeterminate, and it belongs to A and to O. From “Every man is an animal” it follows that every non-animal is a non-man. John of St. Thomas notes that this is a conversion according to meaning, since the extremes do not remain the same. The verse is <em>FECI simpliciter convertitur, EVA per acci, ASTO per contra, sic fit conversio tota.</em></p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); John of St. Thomas, <i>Outlines of Formal Logic</i>, trans. Francis C. Wade (Marquette University Press, 1955); Jacques Maritain, <i>Formal Logic</i>, trans. Imelda Choquette (Sheed &amp; Ward, 1937).",
        "from": "Before Exercise VII · Opposition, Equipollence, and Conversion"
      },
      {
        "h": "<p><strong>What reasoning is.</strong> Reasoning is the third act of the mind, by which we move from what we already know to what we do not yet know. John of St. Thomas, a seventeenth-century Dominican commentator on St. Thomas, defines argumentation as a “statement in which knowledge follows from something already known” (<em>Summulae</em>, bk. II, ch. 5). Put another way, reasoning is a discourse in which, once certain things have been granted (the <strong>premises</strong>), something else must of necessity be granted (the <strong>conclusion</strong>).</p><p>For example, from “no C is A” and “some B is A,” we see, simply from what these propositions mean, that some B is not C. The movement of the mind from the premises to the conclusion is the <strong>inference</strong>; its expression in words is the argument.</p>",
        "src": "Timothy Kearns, “Logic (General and Historical),” <i>Encyclopedia of Catholic Theology</i> (ect.org, 2025); Timothy Kearns, “Outline and Synopsis of Accounts of Logic in the Western Tradition”; John of St. Thomas, <i>Outlines of Formal Logic</i>, trans. Francis C. Wade (Marquette University Press, 1955); Aristotle, <i>Prior Analytics</i> and <i>Posterior Analytics</i>; Jacques Maritain, <i>Formal Logic</i>, trans. Imelda Choquette (Sheed &amp; Ward, 1937).",
        "from": "The Third Act: Reasoning · Card 1"
      },
      {
        "h": "<p><strong>The syllogism, broad and narrow.</strong> In Greek, and in the languages that took the word from Greek, reasoning of this kind is called a <em>syllogism</em>; originally the word meant what “reasoning” means in English. In ordinary use it has come to mean a set form of argument, the syllogism in the narrow sense: two premises and a conclusion, relating three terms.</p><p>Why three terms? In the second act we join two terms in one proposition, and two terms alone give a single proposition, not a chain of reasoning. The simplest reasoning takes three terms related across two propositions, and from these alone it draws a third proposition that must be true if the first two are. “Every man is mortal; Socrates is a man; therefore Socrates is mortal” is the standard example.</p>",
        "src": "",
        "from": "The Third Act: Reasoning · Card 2"
      },
      {
        "h": "<p><strong>Three terms and two premises.</strong> The conclusion has a subject and a predicate. The predicate of the conclusion is the <strong>major term</strong>, and its subject is the <strong>minor term</strong>. The third term appears in both premises but never in the conclusion; it is the <strong>middle term</strong>, so called because it mediates between the other two. The premise that relates the middle term to the major term is the <strong>major premise</strong>, and the premise that relates it to the minor term is the <strong>minor premise</strong>.</p><p>In “Every man is mortal; Socrates is a man; therefore Socrates is mortal,” the major term is “mortal,” the minor term is “Socrates,” and the middle term is “man.” The different positions of the middle term in the two premises are called the <em>figures</em> of the syllogism.</p>",
        "src": "",
        "from": "The Third Act: Reasoning · Card 3"
      }
    ]
  }
];
