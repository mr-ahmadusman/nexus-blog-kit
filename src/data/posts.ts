export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    bio: string;
  };
  publishedAt: string;
  readTime: number;
  category: string;
  tags: string[];
  coverImage: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "modern-web-development-trends-2024",
    title: "Modern Web Development Trends Shaping 2024",
    excerpt: "Explore the cutting-edge technologies and methodologies that are revolutionizing web development in 2024, from AI integration to progressive enhancement.",
    content: `
      <h2>The Evolution of Web Development</h2>
      <p>Web development continues to evolve at breakneck speed. In 2024, we're seeing unprecedented innovations that are reshaping how we build digital experiences.</p>
      
      <h3>AI-Powered Development Tools</h3>
      <p>Artificial intelligence is no longer just a buzzword—it's actively transforming our development workflows. From code completion to automated testing, AI tools are becoming indispensable.</p>
      
      <h3>Performance-First Architecture</h3>
      <p>Modern applications prioritize performance from the ground up. Edge computing, progressive loading, and optimized bundling are becoming standard practices.</p>
      
      <blockquote>
        "The future of web development lies in the seamless integration of AI, performance optimization, and user-centric design."
      </blockquote>
      
      <h3>Sustainable Development Practices</h3>
      <p>Environmental consciousness is driving developers to create more efficient, sustainable web applications that consume less energy and resources.</p>
    `,
    author: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b412?w=150&h=150&fit=crop&crop=face",
      bio: "Senior Frontend Architect with 8+ years experience in React and TypeScript"
    },
    publishedAt: "2024-01-15",
    readTime: 8,
    category: "Technology",
    tags: ["Web Development", "AI", "Performance", "Trends"],
    coverImage: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=400&fit=crop",
    featured: true
  },
  {
    id: "2",
    slug: "mastering-typescript-advanced-patterns",
    title: "Mastering TypeScript: Advanced Patterns for Scalable Applications",
    excerpt: "Deep dive into TypeScript's most powerful features and learn advanced patterns that will make your applications more robust and maintainable.",
    content: `
      <h2>Beyond Basic TypeScript</h2>
      <p>While many developers are comfortable with TypeScript basics, mastering advanced patterns can significantly improve code quality and developer experience.</p>
      
      <h3>Generic Constraints and Conditional Types</h3>
      <p>Learn how to create flexible, type-safe APIs using generic constraints and conditional types that adapt to different input scenarios.</p>
      
      <pre><code>type ApiResponse<T> = T extends string ? { message: T } : { data: T };</code></pre>
      
      <h3>Template Literal Types</h3>
      <p>Template literal types enable powerful string manipulation at the type level, creating more expressive and safer APIs.</p>
      
      <h3>Mapped Types for API Design</h3>
      <p>Discover how mapped types can transform interfaces to create consistent, predictable API patterns across your application.</p>
    `,
    author: {
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      bio: "TypeScript evangelist and open-source contributor"
    },
    publishedAt: "2024-01-12",
    readTime: 12,
    category: "Programming",
    tags: ["TypeScript", "JavaScript", "Development", "Advanced"],
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
    featured: true
  },
  {
    id: "3",
    slug: "design-systems-component-architecture",
    title: "Building Scalable Design Systems: A Component Architecture Guide",
    excerpt: "Learn how to create and maintain design systems that grow with your organization while ensuring consistency and developer productivity.",
    content: `
      <h2>The Foundation of Great Products</h2>
      <p>Design systems are the backbone of scalable product development, ensuring consistency while enabling teams to move fast.</p>
      
      <h3>Component Hierarchies</h3>
      <p>Establishing clear component hierarchies helps maintain order and makes your design system intuitive for new team members.</p>
      
      <h3>Token-Based Design</h3>
      <p>Design tokens create a single source of truth for design decisions, enabling seamless collaboration between designers and developers.</p>
      
      <h3>Documentation and Adoption</h3>
      <p>A design system is only as good as its adoption. Learn strategies for creating compelling documentation that drives usage.</p>
    `,
    author: {
      name: "Maya Patel",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      bio: "Design Systems Lead with experience at Fortune 500 companies"
    },
    publishedAt: "2024-01-10",
    readTime: 10,
    category: "Design",
    tags: ["Design Systems", "UI/UX", "Components", "Architecture"],
    coverImage: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=400&fit=crop",
    featured: true
  },
  {
    id: "4",
    slug: "react-performance-optimization-techniques",
    title: "React Performance Optimization: Beyond the Basics",
    excerpt: "Discover advanced React performance optimization techniques that go beyond memo() and useMemo() to create lightning-fast user experiences.",
    content: `
      <h2>Performance in Modern React</h2>
      <p>React performance optimization requires understanding both the framework's internals and browser behavior patterns.</p>
      
      <h3>Virtual DOM Optimization</h3>
      <p>Learn how React's reconciliation algorithm works and how to write components that work with it, not against it.</p>
      
      <h3>Code Splitting Strategies</h3>
      <p>Implement intelligent code splitting that loads exactly what users need, when they need it.</p>
      
      <h3>State Management Performance</h3>
      <p>Optimize state updates and prevent unnecessary re-renders across large component trees.</p>
    `,
    author: {
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      bio: "React core contributor and performance optimization specialist"
    },
    publishedAt: "2024-01-08",
    readTime: 15,
    category: "Programming",
    tags: ["React", "Performance", "JavaScript", "Optimization"],
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    featured: false
  },
  {
    id: "5",
    slug: "css-container-queries-responsive-design",
    title: "CSS Container Queries: The Future of Responsive Design",
    excerpt: "Container queries are revolutionizing responsive design. Learn how to create components that adapt to their container rather than the viewport.",
    content: `
      <h2>Beyond Media Queries</h2>
      <p>Container queries represent a paradigm shift in how we think about responsive design, enabling truly modular components.</p>
      
      <h3>Container Query Syntax</h3>
      <p>Master the new @container rule and understand how containment contexts work in practice.</p>
      
      <h3>Practical Applications</h3>
      <p>Explore real-world scenarios where container queries solve problems that media queries simply can't handle.</p>
      
      <h3>Browser Support and Fallbacks</h3>
      <p>Learn progressive enhancement strategies to use container queries today while supporting older browsers.</p>
    `,
    author: {
      name: "Emma Johnson",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face",
      bio: "CSS architect and web standards advocate"
    },
    publishedAt: "2024-01-05",
    readTime: 7,
    category: "Design",
    tags: ["CSS", "Responsive Design", "Container Queries", "Modern CSS"],
    coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
    featured: false
  },
  {
    id: "6",
    slug: "serverless-architecture-microservices",
    title: "Serverless Architecture: Building Scalable Microservices",
    excerpt: "Explore how serverless computing is transforming backend development and learn best practices for building resilient, scalable microservices.",
    content: `
      <h2>The Serverless Revolution</h2>
      <p>Serverless architecture is changing how we build and deploy applications, offering unprecedented scalability and cost efficiency.</p>
      
      <h3>Function Design Patterns</h3>
      <p>Learn patterns for designing functions that are both performant and maintainable in a serverless environment.</p>
      
      <h3>Event-Driven Architecture</h3>
      <p>Understand how to build loosely coupled systems using event-driven patterns in serverless environments.</p>
      
      <h3>Monitoring and Observability</h3>
      <p>Discover tools and techniques for monitoring distributed serverless applications effectively.</p>
    `,
    author: {
      name: "Michael Zhang",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      bio: "Cloud architect specializing in serverless and distributed systems"
    },
    publishedAt: "2024-01-03",
    readTime: 11,
    category: "Backend",
    tags: ["Serverless", "Microservices", "Cloud Computing", "Architecture"],
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    featured: false
  }
];

export const categories = ["All", "Technology", "Programming", "Design", "Backend"];

export const popularTags = [
  "JavaScript", "React", "TypeScript", "CSS", "Performance", 
  "Web Development", "Design Systems", "Architecture", "AI", "Serverless"
];