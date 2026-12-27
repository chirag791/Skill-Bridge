/**
 * Skill Bridge - Assessment Questions Dataset
 * 30 questions across 5 categories
 * Categories: Technical, Aptitude, Communication, Problem Solving, Domain Knowledge
 */

const questions = [
  // =====================
  // TECHNICAL (6 questions)
  // =====================
  {
    id: 'T001',
    category: 'Technical',
    question: 'What is the output of the following JavaScript code?\n\nconsole.log(typeof null);',
    options: ['A) null', 'B) object', 'C) undefined', 'D) string'],
    correctAnswer: 'B',
    difficulty: 'easy',
  },
  {
    id: 'T002',
    category: 'Technical',
    question: 'Which Python data structure uses key-value pairs?',
    options: ['A) List', 'B) Tuple', 'C) Dictionary', 'D) Set'],
    correctAnswer: 'C',
    difficulty: 'easy',
  },
  {
    id: 'T003',
    category: 'Technical',
    question: 'What is the time complexity of binary search on a sorted array of n elements?',
    options: ['A) O(n)', 'B) O(n²)', 'C) O(log n)', 'D) O(n log n)'],
    correctAnswer: 'C',
    difficulty: 'medium',
  },
  {
    id: 'T004',
    category: 'Technical',
    question: 'Which SQL clause is used to filter the results of a GROUP BY query?',
    options: ['A) WHERE', 'B) HAVING', 'C) ORDER BY', 'D) FILTER'],
    correctAnswer: 'B',
    difficulty: 'medium',
  },
  {
    id: 'T005',
    category: 'Technical',
    question: 'Which protocol operates at the Transport layer of the OSI model?',
    options: ['A) HTTP', 'B) IP', 'C) TCP', 'D) Ethernet'],
    correctAnswer: 'C',
    difficulty: 'medium',
  },
  {
    id: 'T006',
    category: 'Technical',
    question: 'In an operating system, what is a deadlock?',
    options: [
      'A) When a process uses 100% CPU',
      'B) When two or more processes wait indefinitely for each other to release resources',
      'C) When a process is terminated abruptly',
      'D) When memory is fully utilized',
    ],
    correctAnswer: 'B',
    difficulty: 'medium',
  },

  // =====================
  // APTITUDE (6 questions)
  // =====================
  {
    id: 'A001',
    category: 'Aptitude',
    question: 'If a train travels 360 km in 4 hours, what is its speed in km/h?',
    options: ['A) 80', 'B) 90', 'C) 100', 'D) 70'],
    correctAnswer: 'B',
    difficulty: 'easy',
  },
  {
    id: 'A002',
    category: 'Aptitude',
    question: 'What comes next in the series: 2, 6, 12, 20, 30, ?',
    options: ['A) 40', 'B) 42', 'C) 44', 'D) 36'],
    correctAnswer: 'B',
    difficulty: 'medium',
  },
  {
    id: 'A003',
    category: 'Aptitude',
    question: 'A shopkeeper buys an item for ₹800 and sells it for ₹1000. What is the profit percentage?',
    options: ['A) 20%', 'B) 25%', 'C) 15%', 'D) 30%'],
    correctAnswer: 'B',
    difficulty: 'easy',
  },
  {
    id: 'A004',
    category: 'Aptitude',
    question: 'If all Bloops are Razzles and all Razzles are Lazzles, then are all Bloops Lazzles?',
    options: [
      'A) Yes, definitely',
      'B) No, not necessarily',
      'C) Cannot be determined',
      'D) Only some Bloops are Lazzles',
    ],
    correctAnswer: 'A',
    difficulty: 'easy',
  },
  {
    id: 'A005',
    category: 'Aptitude',
    question: 'The average of five consecutive even numbers is 30. What is the largest number?',
    options: ['A) 32', 'B) 34', 'C) 36', 'D) 38'],
    correctAnswer: 'B',
    difficulty: 'medium',
  },
  {
    id: 'A006',
    category: 'Aptitude',
    question: 'A clock shows 3:15. What is the angle between the hour and minute hands?',
    options: ['A) 0°', 'B) 7.5°', 'C) 15°', 'D) 22.5°'],
    correctAnswer: 'B',
    difficulty: 'hard',
  },

  // =====================
  // COMMUNICATION (6 questions)
  // =====================
  {
    id: 'C001',
    category: 'Communication',
    question: 'During a team meeting, a colleague presents an idea you strongly disagree with. What is the most professional response?',
    options: [
      'A) Interrupt and immediately point out the flaws',
      'B) Stay silent and bring it up later privately',
      'C) Wait for them to finish, then politely present your concerns with supporting reasoning',
      'D) Ask others in the meeting to agree with you against the idea',
    ],
    correctAnswer: 'C',
    difficulty: 'medium',
  },
  {
    id: 'C002',
    category: 'Communication',
    question: 'Which of the following is the most effective way to begin a formal email to a potential employer?',
    options: [
      'A) "Hey, I saw your job posting..."',
      'B) "Dear Hiring Manager, I am writing to express my interest in..."',
      'C) "To Whom It Concerns, I want a job..."',
      'D) "Hi there, check out my resume!"',
    ],
    correctAnswer: 'B',
    difficulty: 'easy',
  },
  {
    id: 'C003',
    category: 'Communication',
    question: 'What is the primary purpose of active listening in a professional setting?',
    options: [
      'A) To appear engaged while planning your response',
      'B) To fully understand the speaker\'s message before responding',
      'C) To remember all details for future use against the speaker',
      'D) To show that you are the smartest person in the room',
    ],
    correctAnswer: 'B',
    difficulty: 'easy',
  },
  {
    id: 'C004',
    category: 'Communication',
    question: 'You are presenting a technical project to a non-technical audience. What is the best approach?',
    options: [
      'A) Use all technical jargon to show your expertise',
      'B) Skip the technical details entirely',
      'C) Use simple language, analogies, and focus on outcomes and impact',
      'D) Present it the same way you would to a technical team',
    ],
    correctAnswer: 'C',
    difficulty: 'medium',
  },
  {
    id: 'C005',
    category: 'Communication',
    question: 'What does non-verbal communication include?',
    options: [
      'A) Only written text messages',
      'B) Body language, facial expressions, eye contact, and tone of voice',
      'C) Only sign language for the hearing impaired',
      'D) Only email communication',
    ],
    correctAnswer: 'B',
    difficulty: 'easy',
  },
  {
    id: 'C006',
    category: 'Communication',
    question: 'A client is upset about a delayed project. How should you respond?',
    options: [
      'A) Blame the technical team for the delay',
      'B) Acknowledge the concern, apologize sincerely, explain the reason, and present a revised plan',
      'C) Tell them delays are normal in software projects',
      'D) Avoid the client until the project is done',
    ],
    correctAnswer: 'B',
    difficulty: 'medium',
  },

  // =====================
  // PROBLEM SOLVING (6 questions)
  // =====================
  {
    id: 'PS001',
    category: 'Problem Solving',
    question: 'Which sorting algorithm has the best average-case time complexity?',
    options: ['A) Bubble Sort - O(n²)', 'B) Merge Sort - O(n log n)', 'C) Selection Sort - O(n²)', 'D) Insertion Sort - O(n²)'],
    correctAnswer: 'B',
    difficulty: 'medium',
  },
  {
    id: 'PS002',
    category: 'Problem Solving',
    question: 'What data structure would be most efficient for implementing an "undo" feature in a text editor?',
    options: ['A) Queue', 'B) Array', 'C) Stack', 'D) Linked List'],
    correctAnswer: 'C',
    difficulty: 'easy',
  },
  {
    id: 'PS003',
    category: 'Problem Solving',
    question: 'A function calls itself with a smaller input until a base case is reached. This is called:',
    options: ['A) Iteration', 'B) Recursion', 'C) Encapsulation', 'D) Polymorphism'],
    correctAnswer: 'B',
    difficulty: 'easy',
  },
  {
    id: 'PS004',
    category: 'Problem Solving',
    question: 'You have an array [3, 1, 4, 1, 5, 9, 2, 6]. After one pass of Bubble Sort, what will the last element be?',
    options: ['A) 6', 'B) 9', 'C) 5', 'D) 2'],
    correctAnswer: 'B',
    difficulty: 'medium',
  },
  {
    id: 'PS005',
    category: 'Problem Solving',
    question: 'Which approach breaks a complex problem into overlapping subproblems and stores their solutions to avoid redundant computation?',
    options: ['A) Greedy Algorithm', 'B) Divide and Conquer', 'C) Dynamic Programming', 'D) Backtracking'],
    correctAnswer: 'C',
    difficulty: 'hard',
  },
  {
    id: 'PS006',
    category: 'Problem Solving',
    question: 'What is the minimum number of moves to solve the Tower of Hanoi puzzle with 3 disks?',
    options: ['A) 5', 'B) 6', 'C) 7', 'D) 8'],
    correctAnswer: 'C',
    difficulty: 'medium',
  },

  // =====================
  // DOMAIN KNOWLEDGE (6 questions)
  // =====================
  {
    id: 'DK001',
    category: 'Domain Knowledge',
    question: 'In Machine Learning, what is "overfitting"?',
    options: [
      'A) When a model performs well on training data but poorly on unseen data',
      'B) When a model is too simple to learn from the data',
      'C) When the training dataset is too large',
      'D) When a model trains for too few epochs',
    ],
    correctAnswer: 'A',
    difficulty: 'medium',
  },
  {
    id: 'DK002',
    category: 'Domain Knowledge',
    question: 'Which of the following is a supervised learning algorithm?',
    options: ['A) K-Means Clustering', 'B) DBSCAN', 'C) Linear Regression', 'D) Autoencoders'],
    correctAnswer: 'C',
    difficulty: 'easy',
  },
  {
    id: 'DK003',
    category: 'Domain Knowledge',
    question: 'What does REST stand for in the context of web APIs?',
    options: [
      'A) Remote Execution and State Transfer',
      'B) Representational State Transfer',
      'C) Rapid Endpoint Sharing Technology',
      'D) Resource and Entity Sharing Transfer',
    ],
    correctAnswer: 'B',
    difficulty: 'easy',
  },
  {
    id: 'DK004',
    category: 'Domain Knowledge',
    question: 'Which software development methodology delivers working software in short iterations called sprints?',
    options: ['A) Waterfall', 'B) V-Model', 'C) Agile/Scrum', 'D) Big Bang'],
    correctAnswer: 'C',
    difficulty: 'easy',
  },
  {
    id: 'DK005',
    category: 'Domain Knowledge',
    question: 'In neural networks, what is the role of an activation function?',
    options: [
      'A) To initialize the weights of the network',
      'B) To introduce non-linearity into the model, enabling it to learn complex patterns',
      'C) To set the learning rate for gradient descent',
      'D) To split the dataset into training and test sets',
    ],
    correctAnswer: 'B',
    difficulty: 'hard',
  },
  {
    id: 'DK006',
    category: 'Domain Knowledge',
    question: 'Which design pattern ensures only one instance of a class is created throughout an application?',
    options: ['A) Factory Pattern', 'B) Observer Pattern', 'C) Singleton Pattern', 'D) Strategy Pattern'],
    correctAnswer: 'C',
    difficulty: 'medium',
  },
];

module.exports = questions;
