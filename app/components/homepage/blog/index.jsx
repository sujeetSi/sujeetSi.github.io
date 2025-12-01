// @flow strict
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import BlogCard from './blog-card';

// Static blog data
const blogs = [
  {
    id: 1,
    title: "How I Started Learning MERN Development",
    description: "A beginner-friendly article about how I started learning JavaScript, React, Express, and MongoDB through small practical projects and hands-on experimentation. I share resources, tips, mistakes, and lessons from my early coding journey.",
    cover_image: "https://res.cloudinary.com/dthpnue1d/image/upload/v1726812250/Top_10_Skills_for_MERN_Stack_Developers_b2ead84e33.jpg",
    url: "",
    published_at: "2024-06-15",
    reading_time_minutes: 4,
    comments_count: 0,
    public_reactions_count: 12
  },
  {
    id: 2,
    title: "Understanding APIs — Beginner Perspective",
    description: "This post explains in simple terms what APIs are, why they matter, and how I used them in my early projects for authentication, fetching data, and performing CRUD operations.",
    cover_image: "https://miro.medium.com/1*I-0DWdhwFvNNJb1nlocu_w.png",
    url: "https://example.com/blog/apis-beginner",
    published_at: "2024-05-11",
    reading_time_minutes: 3,
    comments_count: 1,
    public_reactions_count: 7
  },
  {
    id: 3,
    title: "Building My First React Component",
    description: "I document how I created my first reusable React component and how I learned about props, state, event handlers, and component-based UI thinking.",
    cover_image: "https://i.ytimg.com/vi/bl28F9t9dIM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBAP_dSp5QETq09unKViPa9vS5hYg",
    url: "https://example.com/blog/react-component",
    published_at: "2024-04-20",
    reading_time_minutes: 5,
    comments_count: 3,
    public_reactions_count: 9
  },
  {
    id: 4,
    title: "What I Learned About Git & GitHub",
    description: "A helpful guide for students on how I learned version control, Git commands, branching, merging, and pushing changes using GitHub.",
    cover_image: "https://blog.codingblocks.com/content/images/2025/05/Git---GitHub.png",
    url: "https://example.com/blog/git-learning",
    published_at: "2024-03-10",
    reading_time_minutes: 6,
    comments_count: 0,
    public_reactions_count: 5
  },
  {
    id: 5,
    title: "CSS Flexbox vs Grid: When to Use What",
    description: "A practical comparison of CSS Flexbox and Grid layouts with real examples from my projects. Learn when to choose each layout system.",
    cover_image: "https://media.licdn.com/dms/image/v2/D5612AQE_es4z5pMIZA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1714892538827?e=2147483647&v=beta&t=uWDxr1ZEK1CDDjf_e-qs8PcvCeGEhVXcoDhuV9Fe9SI",
    url: "https://example.com/blog/flexbox-vs-grid",
    published_at: "2024-02-18",
    reading_time_minutes: 7,
    comments_count: 2,
    public_reactions_count: 15
  },
  {
    id: 6,
    title: "My First React.js Project",
    description: "How I built a simple REST API using Node.js and Express, including lessons about middleware, routing, and error handling.",
    cover_image: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fae61jjjl4rmjx0hsem1o.jpg",
    url: "https://example.com/blog/nodejs-project",
    published_at: "2024-01-25",
    reading_time_minutes: 8,
    comments_count: 4,
    public_reactions_count: 18
  },
  {
    id: 7,
    title: "JavaScript Array Methods Every Developer Should Know",
    description: "A comprehensive guide to map, filter, reduce, and other essential JavaScript array methods with practical examples.",
    cover_image: "https://media.geeksforgeeks.org/wp-content/cdn-uploads/20220614183844/Best-known-ARRAY-methods.png",
    url: "https://example.com/blog/js-array-methods",
    published_at: "2023-12-20",
    reading_time_minutes: 5,
    comments_count: 1,
    public_reactions_count: 11
  },
  {
    id: 8,
    title: "Debugging Tips for Beginners",
    description: "Common debugging strategies I learned as a beginner, including console logging, browser DevTools, and logical thinking.",
    cover_image: "https://media.geeksforgeeks.org/wp-content/uploads/20240611174446/Debugging.webp",
    url: "https://example.com/blog/debugging-tips",
    published_at: "2023-11-15",
    reading_time_minutes: 4,
    comments_count: 0,
    public_reactions_count: 8
  }
];

function Blog() {

  return (
    <div id='blogs' className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl  opacity-20"></div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent  w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Blogs
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
        {
          blogs.slice(0, 6).map((blog, i) => (
            blog?.cover_image &&
            <BlogCard blog={blog} key={i} />
          ))
        }
      </div>

      <div className="flex justify-center  mt-5 lg:mt-12">
        <Link
          className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
          role="button"
          href="/blog"
        >
          <span>View More</span>
          <FaArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default Blog;