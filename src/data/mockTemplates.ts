/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SyllabusData, LessonPlanData, LectureNotesData, HandoutData, QuestionPaperData, QuestionBankItem, QuizData, RubricData, ProgramOutcomeMapping, DepartmentReport } from "../types";

export const SEED_COURSES = [
  {
    id: "CS-301",
    code: "CS-301",
    name: "Artificial Intelligence & Expert Systems",
    program: "Bachelor of Technology in Computer Science",
    semester: "Semester V",
    credits: 4,
    hours: 60,
    type: "Core" as const,
    prerequisites: "Data Structures and Algorithms (CS-201), Discrete Mathematics (MA-105)",
    audience: "Third-year Computer Science undergraduates and AI aspirants",
    difficulty: "Intermediate" as const,
    bloomLevel: "Analyze & Evaluate",
    createdAt: "2026-06-01T08:00:00Z"
  },
  {
    id: "EE-102",
    code: "EE-102",
    name: "Basic Electrical and Electronics Engineering",
    program: "Bachelor of Technology in Engineering (Common)",
    semester: "Semester I",
    credits: 3,
    hours: 45,
    type: "Core" as const,
    prerequisites: "Higher Secondary Physics, Integration & Differential Calculus",
    audience: "First-year general engineering students",
    difficulty: "Beginner" as const,
    bloomLevel: "Understand & Apply",
    createdAt: "2026-06-02T10:00:00Z"
  },
  {
    id: "MGT-410",
    code: "MGT-410",
    name: "Strategic Brand Management & UX Dynamics",
    program: "Master of Business Administration (Marketing)",
    semester: "Semester III",
    credits: 3,
    hours: 45,
    type: "Elective" as const,
    prerequisites: "Marketing Management Foundations (MGT-101)",
    audience: "MBA Marketing majors interested in design and consumer behavior",
    difficulty: "Advanced" as const,
    bloomLevel: "Evaluate & Create",
    createdAt: "2026-06-03T14:30:00Z"
  }
];

export const FALLBACK_SYLLABUS: SyllabusData = {
  courseId: "CS-301",
  courseDescription: "This course offers a comprehensive overview of the fundamental concepts, theories, and algorithmic methods of intelligent systems. Students will study search strategies, knowledge representations, deep neural models, heuristic planning, and the ethical responsibilities of expert systems.",
  courseObjectives: [
    "To introduce core concepts of artificial intelligence, search criteria, and local search algorithms.",
    "To develop knowledge presentation constructs, logical systems, and reasoning mechanisms.",
    "To explore the mathematical workings of expert systems, learning paradigms, and neural networks."
  ],
  courseOutcomes: [
    "CO-1: Formulate mathematical formulations of computational search spaces for adversarial games.",
    "CO-2: Select correct knowledge structures (semantic nets, first-order logic) to formulate reasoning models.",
    "CO-3: Design expert system rulebases and configure inference rules utilizing backward chaining.",
    "CO-4: Critically evaluate deep learning model tradeoffs under constrained storage thresholds."
  ],
  units: [
    {
      title: "Unit I: Foundations of Search and Adversarial Agents",
      topics: [
        "Intelligence, Turing Limits, and Rationality",
        "Uninformed vs. Informed Search Tactics (A* and IDA*)",
        "Adversarial Search, Alpha-Beta Prunings, and Heuristic Evaluations"
      ],
      learningOutcomes: [
        "Construct search trees for discrete action spaces",
        "Optimize min-max performance using pruning metrics"
      ]
    },
    {
      title: "Unit II: Knowledge representations & Logic Systems",
      topics: [
        "Propositional Logic, Syntax, and Inference Foundations",
        "First-Order Logic (FOL) Quantification",
        "Semantic Nets, Frame systems, and Concept Ontologies"
      ],
      learningOutcomes: [
        "Translate natural English statements into FOL formulas",
        "Map domain semantics onto graphical nets"
      ]
    },
    {
      title: "Unit III: Expert Systems and Chaining engines",
      topics: [
        "Architecture of Production Rule Systems",
        "Forward-Chaining vs. Backward-Chaining Rules",
        "Handling Uncertainty with MYCIN Belief Factors"
      ],
      learningOutcomes: [
        "Implement diagnostic rules for therapeutic classification",
        "Calculate continuous belief confidence ratios"
      ]
    }
  ],
  recommendedTools: [
    "Google Colab (Python 3.10+)",
    "Prolog (SWI-Prolog compiler)",
    "CLIPS Expert System Shell"
  ],
  textbooks: [
    "Russell, S., & Norvig, P. 'Artificial Intelligence: A Modern Approach', 4th Edition, Pearson Education.",
    "Rich, E., Knight, K., & Nair, S. B. 'Artificial Intelligence', 3rd Edition, Tata McGraw Hill."
  ],
  referenceBooks: [
    "Luger, G. F. 'Artificial Intelligence: Structures and Strategies for Complex Problem Solving', Addison-Wesley.",
    "Giarratano, J., & Riley, G. 'Expert Systems: Principles and Programming', Thompsons Publishing."
  ],
  industryApplications: [
    "Industrial pathfinding engines for automated guided vehicles (AGVs)",
    "Automated legal contract audit tools utilizing inference chaining",
    "Clinical diagnostics and symptom assessment expert filters"
  ],
  bloomMapping: "CO-1 mapped to Cognitive Level L3 (Apply); CO-2 and CO-3 mapped to Level L4 (Analyze); CO-4 mapped to L5 (Evaluate) through rigorous research briefs.",
  assessmentStrategy: "Continuous assessment comprising quizzes (20%), laboratory assignments (30%), interactive mid-term evaluation (20%), and comprehensive end-semester examination (30%)."
};

export const FALLBACK_LESSON_PLAN: LessonPlanData = {
  courseId: "CS-301",
  unitName: "Unit I: Search Systems & Optimization agents",
  teachingMethod: "Interactive Socratic Lecture + Lab Demo",
  duration: "3 Sessions (50 mins each)",
  sessions: [
    {
      sessionNumber: 1,
      topic: "Uninformed Search Spaces: BFS vs. DFS Complexity",
      learningObjective: "Compare time and space complexities of basic search spaces in extreme graphs.",
      activities: "10-min board diagrams, 25-min comparison matching table, 15-min live trace simulation.",
      aiTools: "EduGenie Prompt Tracer: Generates step-by-step state logs for arbitrary tree widths.",
      discussionQuestions: [
        "Under what topology does Depth-First search utilize less memory than Breadth-First?",
        "How do standard loops alter search space behaviors?"
      ],
      assignments: "Write structural matrices tracing an infinite vertical branch using DFS.",
      assessmentMethods: "Socratic spot-polling + post-session 2-question exit ticket."
    },
    {
      sessionNumber: 2,
      topic: "Heuristic Estimation and A* Algorithmic Guarantee",
      learningObjective: "Prove search path optimality given an admissible heuristic matrix.",
      activities: "Board proofs of f(n) = g(n) + h(n), student exercise tracking visual graph checkpoints.",
      aiTools: "Gemini code playground: Graph paths and Manhattan heuristic calculators.",
      discussionQuestions: [
        "What happens if our heuristic overestimates path costs, but is close to optimal?",
        "Are consistent heuristics always admissible?"
      ],
      assignments: "Calculate shortest Manhattan grids manually in Class A, B networks.",
      assessmentMethods: "Structured peer review of generated path trace logs."
    },
    {
      sessionNumber: 3,
      topic: "Adversarial Checkpoints: Minimax with Alpha-Beta Pruning",
      learningObjective: "Execute alpha-beta tree cutoffs manually to optimize CPU processing workloads.",
      activities: "Flipped classroom group activity where students simulate pruning gates under a timers constraint.",
      aiTools: "Interactive Tic-Tac-Toe pruning visually logged using canvas widgets.",
      discussionQuestions: [
        "How does the arrangement of leaves shift pruning efficiency?",
        "What are the physical hardware limits of search depth?"
      ],
      assignments: "Complete the 4-level minimax cutoff tree exercises provided in Slide Deck I.",
      assessmentMethods: "Interactive rubric-graded homework logs."
    }
  ]
};

export const FALLBACK_LECTURE_NOTES: LectureNotesData = {
  courseId: "CS-301",
  subjectName: "Artificial Intelligence",
  unitName: "Unit I",
  topic: "A* Pathfinding and Heuristic Design",
  notes: `### Introduction to A* Search Algorithm
The A* search algorithm is one of the most prominent, robust pathfinding mechanisms in computer science. It combines the traversal efficiency of Dijkstra's algorithm with the goal-oriented heuristic directionality of Best-First search. 

It evaluates nodes by combining the **actual cost from the start node** with the **estimated cost to the goal**:
$$f(n) = g(n) + h(n)$$

Where:
* $g(n)$ is the exact path distance traversed from the root node to node $n$.
* $h(n)$ is the calculated heuristic estimate of the distance from node $n$ to the desired destination.
* $f(n)$ represents the cumulative priority index. A* always expands the candidate node containing the lowest $f(n)$ value.

### Admissibility and Consistency
For A* to be guaranteed to find the absolute shortest path, its heuristic function must be **admissible**:
> **Admissibility**: A heuristic is admissible if it *never overestimates* the true cost to reach the goal. Mathematically, $h(n) \\le h^*(n)$ for all nodes $n$, where $h^*(n)$ is the true optimal cost.

Furthermore, on infinite grids with complex loops, we prefer a **consistent** heuristic:
> **Consistency (Monotonicity)**: For every node $n$ and every successor $P$ of $n$ generated by action $a$, the estimated cost to the goal from $n$ must not exceed the dynamic link cost to $P$ plus the estimate from $P$:
> $$h(n) \\le c(n, a, P) + h(P)$$`,
  keyConcepts: [
    "Pathfinding Search Optimality",
    "Heuristic Function Admissibility",
    "Open List vs. Closed List State Tracking",
    "Graph Expansion Complexity bounds"
  ],
  definitions: [
    {
      term: "Admissible Heuristic",
      definition: "An optimistic assessment function that under-estimates or exactly predicts, but never over-estimates, the actual step cost remaining to reach the destination target."
    },
    {
      term: "Graph Expansion",
      definition: "The computing process of fetching all reachable neighbor states from a current focus node, adding them onto the frontier for priority evaluation."
    }
  ],
  examples: [
    "Manhattan Distance (L1 norm) on grid layouts where movement is strictly axial.",
    "Straight-line Euclidean Distance (L2 norm) when calculating geometric distances across open terrain."
  ],
  caseStudies: [
    "Industrial warehousing layout optimization: An automation giant switched from standard Dijkstra to consistent A* pathfinders, achieving a 42% reduction in route calculation latency across 200 concurrent package transporters."
  ],
  summary: "A* combines Dijkstra's guaranteed precision with Best-First heuristic steering. Admissibility guarantees optimal outcomes, while consistency ensures nodes are processed at most once, which is a major advantage for complex computing architectures.",
  faqs: [
    {
      question: "Will A* find the optimal path if the heuristic is not admissible?",
      answer: "No, optimality is no longer guaranteed. A* might find a faster-calculated path that is slightly longer, prioritizing speed over absolute accuracy."
    },
    {
      question: "Is Dijkstra just a special case of A* search?",
      answer: "Yes, Diorama / Dijkstra is mathematically identical to A* when the heuristic function h(n) = 0 for all nodes."
    }
  ],
  practiceQuestions: [
    "Draw search paths and solve the coordinate grids for a 2x5 grid containing a central vertical wall block using both Euclidean and Manhattan weights.",
    "Prove algebraically that if a heuristic is consistent, it must also be admissible."
  ]
};

export const FALLBACK_HANDOUT: HandoutData = {
  courseId: "CS-301",
  topic: "Bloom's taxonomy & Outcomes Alignment Cheat-Sheet",
  learningOutcomes: [
    "Align learning goals with high-fidelity Bloom verbs.",
    "Formulate Course Outcomes (COs) that are highly measurable during evaluations."
  ],
  summary: "This educational handout acts as a practical cheat-sheet for faculty to align course objectives with measurable task assessments. Outcomes must define a clear action verb, the focal content area, and the target standards matrix without ambiguity.",
  keyTerms: [
    {
      term: "Verifiable Verb",
      explanation: "Actions that can be evaluated directly (e.g. 'design', 'calculate') instead of mental processes that cannot be observed (e.g. 'appreciate', 'understand')."
    },
    {
      term: "Bloom's Taxonomy",
      explanation: "A six-tier classification hierarchy of cognitive complexity: Remember, Understand, Apply, Analyze, Evaluate, Create."
    }
  ],
  formulaSheet: `### Matrix of Outcomes Formulation
A Course Outcome (CO) starts with a strong action verb:
**[CO Verbs Selector]**
1. **L1 (Remember)**: *Define, Recall, State, Label*
2. **L2 (Understand)**: *Explain, Describe, Classify, Interpret*
3. **L3 (Apply)**: *Implement, Solve, Compute, Calculate*
4. **L4 (Analyze)**: *Examine, Compare, Contrast, Categorize*
5. **L5 (Evaluate)**: *Assess, Critique, Justify, Defend*
6. **L6 (Create)**: *Design, Invent, Formulate, Construct*`,
  activities: [
    "Convert this poor outcome 'Students will understand Prolog basics' into an L3 Apply-tier outcome statement.",
    "Work with a peer to write three test questions targeting the L5 Evaluate level for a course syllabus."
  ],
  reflectionQuestions: [
    "How does your department systematically confirm whether course exams assess the appropriate Bloom level?",
    "Why do external accreditation boards reject 'Appreciate course goals' as a valid measurable curriculum mapping?"
  ]
};

export const FALLBACK_QUESTION_PAPER: QuestionPaperData = {
  courseId: "CS-301",
  academicYear: "2026-06",
  term: "Mid-Term Examination",
  durationMinutes: 120,
  totalMarks: 50,
  easyPercentage: 30,
  mediumPercentage: 50,
  hardPercentage: 20,
  sections: [
    {
      sectionName: "Section A (Short Practice & Basic Recall)",
      description: "Answer all questions. Each carries 2 marks.",
      questions: [
        {
          number: 1,
          text: "State the mathematical definition of Heuristic Admissibility.",
          marks: 2,
          bloomLevel: "L1 (Remember)",
          coMapping: "CO-1",
          answerKey: "A heuristic h(n) is admissible if h(n) <= h*(n) for all nodes n, where h*(n) is the true minimal cost to the goal."
        },
        {
          number: 2,
          text: "Differentiate between Propositional Syntax and Logical Semantics.",
          marks: 2,
          bloomLevel: "L2 (Understand)",
          coMapping: "CO-2",
          answerKey: "Syntax defines the letters, grammar, and operators (AND, OR) permitted. Semantics defines truth values (True, False) mapping values onto objects."
        },
        {
          number: 3,
          text: "What is swamping in chaining-forward expert systems?",
          marks: 2,
          bloomLevel: "L2 (Understand)",
          coMapping: "CO-3",
          answerKey: "Swamping happens when rulebases are evaluated without matching filters, resulting in high calculation cycles without yielding classifications."
        }
      ]
    },
    {
      sectionName: "Section B (Analytical Mapping Problems)",
      description: "Answer any two questions. Each carries 12 marks.",
      questions: [
        {
          number: 4,
          text: "Using SWI-Prolog notation, write a rule schema modeling familial structures. Translate 'All fathers are male parents' and 'Jack is the parent of Jill and is male' into first-order logical clauses, and resolve the database to prove JACK is Jill's father.",
          marks: 12,
          bloomLevel: "L3 (Apply)",
          coMapping: "CO-2",
          answerKey: "FOL clauses: Parent(Jack, Jill) ^ Male(Jack). Father(X, Y) :- Parent(X, Y), Male(X)."
        },
        {
          number: 5,
          text: "A robot operates on a 1D grid. Move cost is 1. Estimate h(n) = absolute delta. Trace node expansions using standard A* given start = 0, target = 4, with a hazard trap block at coordinate index 2.",
          marks: 12,
          bloomLevel: "L4 (Analyze)",
          coMapping: "CO-1",
          answerKey: "Start A* frontier tracks. At n=1, f = 1 + h(1) = 4. Trap blocked forces detour or backtrack analysis."
        }
      ]
    },
    {
      sectionName: "Section C (High-Level Integrative Case Study)",
      description: "Compulsory question of 20 marks.",
      questions: [
        {
          number: 6,
          text: "Design a rule-based clinical consulting expert system schema to prioritize ICU triage under dynamic criteria. Discuss the rule precedence patterns, chaining controls, and how your system recalculates priorities when a patient's pulse changes.",
          marks: 20,
          bloomLevel: "L5 (Evaluate) / L6 (Create)",
          coMapping: "CO-3 / CO-4",
          answerKey: "Design schema outlining: 1. Priority queues, 2. Fact structures containing Pulse(A, rate), 3. Inference rule triggers such as: IF Pulse(P, R) ^ R < 50 => TriageStatus(P, High)."
        }
      ]
    }
  ],
  markingScheme: "Highly objective grading scorecard. 20% for database declaration, 40% for algorithmic precision, 30% for systemic architectural diagram blocks, and 10% for grammar details."
};

export const FALLBACK_QUESTION_BANK: QuestionBankItem[] = [
  {
    id: "QB-101",
    courseId: "CS-301",
    unit: "Unit I",
    difficulty: "Easy",
    bloomLevel: "L1 (Remember)",
    type: "MCQ",
    question: "Which of the following describes a search heuristic that never overestimates the true remaining cost?",
    options: ["Admissible", "Consistent", "Monotonic", "Informed"],
    correctAnswer: "Admissible",
    explanation: "An admissible heuristic is mathematically defined as always predicting equal to or less than the true remaining step cost."
  },
  {
    id: "QB-102",
    courseId: "CS-301",
    unit: "Unit I",
    difficulty: "Medium",
    bloomLevel: "L3 (Apply)",
    type: "MCQ",
    question: "If a heuristic is consistent, it means which of the following holds?",
    options: [
      "h(n) <= c(n, a, n') + h(n')",
      "h(n) >= h*(n)",
      "f(n) always decreases",
      "h(n) = g(n)"
    ],
    correctAnswer: "h(n) <= c(n, a, n') + h(n')",
    explanation: "Consistent heuristics strictly require that the cost of transitioning to a neighbor node plus the neighbor's estimated cost doesn't exceed the current node's estimate."
  },
  {
    id: "QB-103",
    courseId: "CS-301",
    unit: "Unit II",
    difficulty: "Easy",
    bloomLevel: "L2 (Understand)",
    type: "True/False",
    question: "First-Order Logic supports predicates and quantifiers, whereas Propositional Logic only supports basic boolean variables.",
    correctAnswer: "True",
    explanation: "Propositional Logic deals strictly with truth values of whole statements, and misses quantification variables."
  },
  {
    id: "QB-104",
    courseId: "CS-301",
    unit: "Unit III",
    difficulty: "Hard",
    bloomLevel: "L5 (Evaluate)",
    type: "Scenario-Based",
    question: "An automotive assembly diagnostic expert system experiences infinite cycles when matching electrical faults. Upon investigation, you discover a circular trigger rule. Discuss how to resolve this cycle with backward chaining priorities.",
    correctAnswer: "Introduce loop-detection lists in the inference engine, locking facts upon traversal, or applying conflict resolution strategies like Rule Activation Recency.",
    explanation: "Storing facts in an open-list prevents the engine from verifying circular dependencies recursively."
  }
];

export const FALLBACK_QUIZ: QuizData = {
  id: "QZ-01",
  courseId: "CS-301",
  topic: "AI Agents & Representation Basics",
  durationMinutes: 15,
  difficulty: "Medium",
  questions: [
    {
      id: "Q-1",
      type: "MCQ",
      text: "What is the primary visual difference between Breadth-First search (BFS) and Depth-First search (DFS) frontier queues?",
      options: [
        "BFS utilizes a FIFO Queue; DFS utilizes a LIFO Stack",
        "BFS is always optimal; DFS uses more RAM",
        "DFS explores shallow nodes first",
        "There is no functional difference"
      ],
      correctAnswer: "BFS utilizes a FIFO Queue; DFS utilizes a LIFO Stack",
      explanation: "FIFO (First In, First Out) is used in BFS to explore layers of identical depth first, whereas LIFO (Last In, First Out) deepens traversal paths."
    },
    {
      id: "Q-2",
      type: "True/False",
      text: "Is the straight-line distance on a physical planar coordinate grid always an admissible heuristic?",
      correctAnswer: "True",
      explanation: "Yes, because the straight line is the shortest distance between any two points. It can never overestimate the actual travel cost."
    },
    {
      id: "Q-3",
      type: "Multiple Select",
      text: "Which of the following are valid cognitive layers of Bloom's Taxonomy? (Select all that apply)",
      options: [
        "L1: Remember",
        "L2: Understand",
        "L3: Apply",
        "L4: Speculate"
      ],
      correctAnswer: "L1: Remember,L2: Understand,L3: Apply",
      explanation: "Remember, Understand, and Apply are the initial three layers. 'Speculate' is not a layer of traditional Bloom classification."
    },
    {
      id: "Q-4",
      type: "Fill in the Blank",
      text: "In expert systems, rule verification that starts with facts and moves toward conclusions is called ________ Chaining.",
      correctAnswer: "Forward",
      explanation: "Forward Chaining starts with base facts and derives new facts until a conclusion is verified."
    }
  ]
};

export const FALLBACK_RUBRIC: RubricData = {
  courseId: "CS-301",
  taskTitle: "Design Project: Expert Chaining System Design",
  totalMarks: 100,
  rows: [
    {
      criteria: "Knowledge Base Specification",
      weightage: "30%",
      excellent: "All domain rules (50+) logical mapping are perfectly accurate in FOL notation, covering edge cases.",
      good: "Rules cover main operations, but a few diagnostic logical bounds contain small redundancies.",
      satisfactory: "Rules compile, but logical patterns are basic and suffer from shallow checking parameters.",
      needsImprovement: "Rules contain critical syntactic loops and raise continuous resolution faults."
    },
    {
      criteria: "Algorithmic Efficiency",
      weightage: "30%",
      excellent: "Optimizations (alpha pruning, loop checking) are fully coded, tracing node speed with perfect timing graphs.",
      good: "Pathfinder runs correctly but skips optimal route logs in special case geometries.",
      satisfactory: "Algorithm behaves like standard depth-first search, taking long latency intervals.",
      needsImprovement: "Execution halts with stack overflows and ignores grid hazard maps."
    }
  ]
};

export const FALLBACK_MAPPING: ProgramOutcomeMapping[] = [
  {
    id: "MAP-01",
    courseId: "CS-301",
    courseOutcomeNo: "CO-1",
    courseOutcomeText: "Formulate computational search spaces for adversarial gaming environments.",
    poMapping: [
      { poId: "PO-1 (Engineering Knowledge)", level: 3, justification: "Heuristics and discrete state search directly build computational mathematics models required for computer sciences." },
      { poId: "PO-2 (Problem Analysis)", level: 3, justification: "Formulating state branch depths forces analyzing the big-O performance limits of algorithms." },
      { poId: "PO-3 (Design/Development of Solutions)", level: 2, justification: "Requires coding graph structures to execute optimal node pruning rules." }
    ]
  },
  {
    id: "MAP-02",
    courseId: "CS-301",
    courseOutcomeNo: "CO-2",
    courseOutcomeText: "Translate natural English statements into first-order logic logic bounds.",
    poMapping: [
      { poId: "PO-1 (Engineering Knowledge)", level: 2, justification: "Provides theoretical propositional bounds to structure databases." },
      { poId: "PO-2 (Problem Analysis)", level: 3, justification: "Analyzing ambiguity in verbal instructions and proving statements requires deep mathematical reasoning." }
    ]
  }
];

export const MOCKED_ADMIN_DATA = {
  usageStats: {
    totalCreditsSyllabus: 630,
    totalCreatedDocuments: 2450,
    activeSubscribedFaculty: 42,
    apiResourceTokensConsumed: "2,350K / 5,000K",
    quotaStatus: "Healthy (47% utilized)",
  },
  syllabusTemplates: [
    { id: "TEMP-1", name: "NBA/Outcome-Based Accreditation Standard Template", status: "Active", usedBy: 18 },
    { id: "TEMP-2", name: "Traditional University Syllabus Layout (C-Scheme)", status: "Active", usedBy: 12 },
    { id: "TEMP-3", name: "Syllabus Brief with Lab Integration Layout", status: "Inactive", usedBy: 0 }
  ],
  questionPatterns: [
    { id: "PAT-1", name: "End-Semester Engineering Exam (50-20-30 layout)", status: "Standard", marks: 100 },
    { id: "PAT-2", name: "Internal Evaluator Quiz pattern (MCQ heavy)", status: "Active", marks: 25 },
    { id: "PAT-3", name: "Case Study Analytical Review Paper (HOTS heavy)", status: "Custom", marks: 50 }
  ]
};

export const MOCKED_HOD_REPORTS: DepartmentReport[] = [
  {
    id: "REP-01",
    facultyName: "Dr. Elizabeth Vance",
    courseName: "CS-301: Artificial Intelligence & Expert Systems",
    moduleGenerated: "Syllabus, Lesson Plan V1",
    status: "Pending Review",
    createdAt: "2026-06-04T09:00:00Z"
  },
  {
    id: "REP-02",
    facultyName: "Prof. Alan Turing Jr.",
    courseName: "MA-302: Discrete Computational Structures",
    moduleGenerated: "Mid-Term Question Paper",
    status: "Approved",
    reviewComments: "A highly rigorous exam paper. Bloom levels match expectations.",
    reviewedBy: "Dr. Arthur Pendelton (HOD CS)",
    createdAt: "2026-06-03T11:20:00Z"
  },
  {
    id: "REP-03",
    facultyName: "Dr. Sarah Jenkins",
    courseName: "CS-202: Object Oriented Modeling and Logic Design",
    moduleGenerated: "Lesson Plans (12 Weeks)",
    status: "Revision Requested",
    reviewComments: "Please increase the number of discussion questions associated with SOLID design paradigms.",
    reviewedBy: "Dr. Arthur Pendelton (HOD CS)",
    createdAt: "2026-06-02T15:45:00Z"
  }
];

// Plural exports mapped to match App interface lists
export const MOCK_COURSES = SEED_COURSES;
export const MOCK_SYLLABI = [FALLBACK_SYLLABUS];
export const MOCK_LESSON_PLANS = [FALLBACK_LESSON_PLAN];
export const MOCK_LECTURE_NOTES = [FALLBACK_LECTURE_NOTES];
export const MOCK_HANDOUTS = [FALLBACK_HANDOUT];
export const MOCK_QUESTION_PAPERS = [FALLBACK_QUESTION_PAPER];
export const MOCK_QUESTION_BANK = FALLBACK_QUESTION_BANK;
export const MOCK_QUIZZES = [FALLBACK_QUIZ];
export const MOCK_RUBRICS = [FALLBACK_RUBRIC];
