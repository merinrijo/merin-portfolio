// Project data lives here so new projects can be added without touching JSX.
// image: put files in client/src/assets and import them, or use a hosted URL.
const projects = [
  {
    id: 1,
    name: 'E-Commerce Web Application',
    description:
      'A responsive e-commerce application where users can browse products, view product details, and manage their shopping cart.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: 'https://placehold.co/600x375/0d9488/f7f8fa?text=E-Commerce+App',
    github: 'https://github.com/YOUR_GITHUB_USERNAME/ecommerce-app',
    demo: 'YOUR_LIVE_DEMO_URL',
  },
  {
    id: 2,
    name: 'Hall Ticket Generator',
    description: 'A web application for generating and managing student hall tickets.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: 'https://placehold.co/600x375/0f766e/f7f8fa?text=Hall+Ticket+Generator',
    github: 'https://github.com/YOUR_GITHUB_USERNAME/hall-ticket-generator',
    demo: 'YOUR_LIVE_DEMO_URL',
  },
  {
    id: 3,
    name: 'Full Stack Task Management Application',
    description:
      'A task management application that allows users to create, update, delete, and track tasks.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: 'https://placehold.co/600x375/134e4a/f7f8fa?text=Task+Manager',
    github: 'https://github.com/YOUR_GITHUB_USERNAME/task-manager',
    demo: 'YOUR_LIVE_DEMO_URL',
  },
];

export default projects;
