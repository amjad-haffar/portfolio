
export type Project = {
  id: string;
  name: string;
  tagline: string;
  screenshots: string[];
  stack: string[];
  category?: string[];
  videoDemo?:string;
  url?: string;
  sourceCode?: string;
  screenshotLayout?: 'mobile' | 'desktop';
  sections: {
    title: string;
    text: string | string[];
  }[];
};

export const projects: Project[] = [
  {
    id: 'future-gym',
    name: 'Future GYM - 2024',
    category:["Mobile App"],
    tagline:
      'A fitness app that improved my posture and my debugging skills.',
    
    url: 'https://play.google.com/store/apps/details?id=net.future_gym&hl=en',
    stack: ['Adaptability','Refactoring', 'Problem Solving','Flutter'],
    screenshots: [
      '/images/FG1.jpeg',
      '/images/FG2.jpg',
      '/images/FG3.jpg',
      '/images/FG4.jpeg',
      '/images/FG7.jpeg',
      '/images/FG6.jpg',
      // '/images/FG5.jpeg',
    ],
    sections: [
      {
        title: 'The Story',
        text: `Future GYM is an existing large fitness app, that needed major fixes and upgrade 
        with an ambitious client who had another hundred features in mind.
        As the project evolved, the backend was rebuilt, and the 
        Flutter app needed significant updates to keep up.
        Somehow, this became both my favorite and most challenging
        project. `,
      },
      {
        title: 'The Meme',
        text: `The name "Future" eventually became a running joke
        within the company. Between the endless features and fixes,
        we started questioning our own future too 😂.`,
      },
      {
        title: 'What I Did',
        text: `Modernised the app, adapted it to the new backend APIs,
        refactored existing components, and implemented
        new features while keeping the codebase maintainable.`,
      },
      {
        title: 'The Tricky Part',
        text: 'Improving existing code without introducing new problems elsewhere 😵‍💫.',
      },
      {
        title: 'The Unexpected',
        text: `The client kept correcting my posture during meetings. Apparently, working on a fitness app comes with free posture coaching 🤣.
          "Blame the backend" doesn't work for this project 💔😅
        `,
      },
    ],
  },
  {
  id: 'blue-buysale',
    name: 'Blue BuySale - 2025',
    
    category:["Mobile App"],
  tagline:
    'A complex marketplace app, led by a harmonised development team',
  screenshots: [
    '/images/bb1.png',
      '/images/bb2.png',
      '/images/bb3.png',
      '/images/bb4.png',
      '/images/bb5.png',
      '/images/bb7.png',
      '/images/bb6.png',],
  stack: ['Shared Ownership', 'Reusability', 'Making it our Way','Flutter'],
  url:'https://play.google.com/store/apps/details?id=com.bluebuysale.app&hl=en_GB',
  sections: [
    {
      title: 'The Story',
      text: `We were building everything from scratch, which meant we could build it our way 😎.
      Having learned from our mistakes in previous projects, we had a much better idea of how we wanted to structure the app and work together.
      Despite being a fairly large application, it ended up being one of the quickest projects we delivered.`,
    },
    {
      title: 'What I Did',
      text: `Designed the application architecture and developed
      features including dynamic forms, advanced filtering, subscription packages, and many charts.`,
    },
    {
      title: 'The Tricky Part',
      text: `Imagine a marketplace, a social media platform,
        and a business management app all living in the same
        codebase. Now imagine how many features they share 😅.`,
    },
    {
      title: 'The Unexpected',
      text: `it felt like everyone was a team leader. Everyone took ownership, contributed ideas, and
      helped shape the project. Somehow, we were all on the same wavelength.
      For once, the size of the project wasn't reflected in the amount of chaos.`,
    },
  ],
},
];
export const otherProjects: Project[] = [
{
  id: 'trimind',
  name: 'TriMind - 2026',
  category:["AI", "Web"],
  screenshotLayout:'desktop',
  tagline: 'Knowing what AI predicts is not enough. We need to know why AND a clear explanation.',
  screenshots: [
    '/images/XAI1.png',
    '/images/XAI2.png',
    '/images/XAI3.png',
    '/images/XAI4.png',
    '/images/XAI5.png',
  ],
  stack: [
    'Explainable AI',
    'LLM Integration',
    'Team Collaboration',
    'Trello',
    'Streamlit',
    'Python',
  ],
  sourceCode: 'https://github.com/TriMind-XAI/TriMindApp',
  sections: [
    {
      title: 'The Problem',
      text: 'An AI model can predict whether a patient has a particular disease, but how can we understand what influenced that prediction? And how do we explain it to someone with no technical background? TriMind was developed as part of my MSc in AI to explore these questions.',
    },
    {
      title: 'Built',
      text: 'An interactive platform that brings together machine learning, explainable AI (XAI) and LLMs. Users can train models on medical images or tabular data, explore their predictions using different explanation techniques, and generate natural language explanations tailored to clinicians, researchers or patients.',
    },
    {
      title: 'Learned',
      text: 'This project taught me how to approach development through research and experimentation. Rather than starting with a fixed solution, we explored different approaches, compared their results and built upon what we discovered.',
    },
    {
      title: 'One Thing Led to Another',
      text: `What I loved about this project was how it kept evolving.
       Every time we implemented something, we became curious about what else we could do with it.
        From comparing different explanation methods to exploring counterfactuals and 3D medical images, 
        there was always another idea worth experimenting with. 
        The project became as much about exploration as it was about building the application itself.`,    },
  ],
},
{
  id: 'waste-sorting-robot',
  name: 'Waste Sorting Robot - 2026',
  category: ['AI' , 'Robotics'],
  screenshotLayout: 'desktop',
  videoDemo: '/video/sortrobotvideo.mp4',
  tagline: 'Detecting waste is one thing. Teaching a robot what to do with it is another.',
  screenshots: [ 
    '/images/sort1.png',
  ],
  stack: [
    'Python',
    'Computer Vision',
    'YOLOv5',
    'OpenCV',
    'Webots',
    'Robotics',
    'Model Fine-tuning',
  ],
  sourceCode: 'https://github.com/amjad-haffar/SortRobot',
  sections: [
    {
    title: 'The Problem',
    text: 'How can a robot independently recognise, make decisions, collect and sort recyclable waste?',
  },
  {
    title: 'Built',
    text: 'An autonomous waste-sorting robot using a simulated KUKA youBot in Webots, combining computer vision, robotic arm control, navigation and automated decision-making.',
  },
  {
    title: 'The Challenge',
    text: `Surprisingly, one of the hardest parts of this project was collecting the training data.
    Rather than manually labelling images, I developed an automated dataset generation system within Webots.
    This involved randomising object positions, transforming 3D world coordinates into camera coordinates,
    It turned into a much more mathematical challenge than I initially expected.`,
  },
  {
    title: 'Learned',
    text: [
      'Coordinating interconnected tasks in real time.',
      'Making decisions based on previous actions and changing conditions.',
      'Managing interruptions and transitions between behaviours.',
      'Combining computer vision with autonomous robotic control.',
    ],},
  ],
},
{
  id: 'tyria',
    name: 'Tyria - 2022',
  category:["Mobile App"],
  tagline: 'Exploring destinations, one optimised route at a time.',
  screenshots: [
    '/images/TY1.png',
    '/images/TY2.png',
    '/images/TY3.png',
    '/images/TY4.png',
    '/images/TY5.png',
    '/images/TY6.png',
  ],
  stack: [
    'Flutter',
    'UI/UX Design',
    'GetX',
    'Mapbox',
    'Genetic Algorithm (Python)',
    'Graphic Design',
    'Backend (Flask)',
  ],
  sourceCode: 'https://github.com/amjad-haffar/selfdrive/',
  sections: [
    {
      title: 'The Idea',
      text: 'Tyria was developed as my final project for my BSc in Software Engineering. The idea was to build a mobile application that helps tourists discover destinations, explore attractions and plan their trips.',
    },
    {
      title: 'Not Just Another App',
      text: 'I used a genetic algorithm to optimise routes between tourist destinations, alongside Mapbox for maps and navigation.',
    },
    {
    title: 'Learned',
    text: 'This project gave me the opportunity to apply theoretical concepts to a practical application, particularly optimisation algorithms. It also helped me develop my skills in mobile development, map integration and connecting application design with technical implementation.',
    },
    {
      title: 'From Design to Development',
      text: 'With my background in graphic design, I wanted to give the application its own visual identity. I designed the entire user interface and logo, combining my interests in design and software development.',
    },
  ],
},
]
