import { BsHeartFill } from 'react-icons/bs';
import { FaCommentAlt } from 'react-icons/fa';

// Static blog data
const blogs = [
  {
    id: 1,
    title: "How I Started Learning MERN Development",
    description: "A beginner-friendly article about how I started learning JavaScript, React, Express, and MongoDB through small practical projects and hands-on experimentation. I share resources, tips, mistakes, and lessons from my early coding journey.",
    cover_image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop",
    url: "https://example.com/blog/mern-learning",
    published_at: "2024-06-15",
    reading_time_minutes: 4,
    comments_count: 0,
    public_reactions_count: 12
  },
  {
    id: 2,
    title: "Understanding APIs — Beginner Perspective",
    description: "This post explains in simple terms what APIs are, why they matter, and how I used them in my early projects for authentication, fetching data, and performing CRUD operations.",
    cover_image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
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
    cover_image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop",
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
    cover_image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=600&fit=crop",
    url: "https://example.com/blog/git-learning",
    published_at: "2024-03-10",
    reading_time_minutes: 6,
    comments_count: 0,
    public_reactions_count: 5
  }
];

// Time converter utility
const timeConverter = (dateString) => {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

// Blog Card Component
function BlogCard({ blog }) {
  return (
    <div className="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group">
      <div className="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
        {blog?.cover_image && (
          <img
            src={blog.cover_image}
            alt={blog.title}
            className='h-full w-full object-cover group-hover:scale-110 transition-all duration-300'
          />
        )}
      </div>

      <div className="p-2 sm:p-3 flex flex-col">
        <div className="flex justify-between items-center text-[#16f2b3] text-sm">
          <p>{timeConverter(blog.published_at)}</p>

          <div className="flex items-center gap-3">
            <p className="flex items-center gap-1">
              <BsHeartFill />
              <span>{blog.public_reactions_count}</span>
            </p>

            {blog.comments_count > 0 && (
              <p className="flex items-center gap-1">
                <FaCommentAlt />
                <span>{blog.comments_count}</span>
              </p>
            )}
          </div>
        </div>

        <a target='_blank' href={blog.url} rel="noopener noreferrer">
          <p className='my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-500'>
            {blog.title}
          </p>
        </a>

        <p className='mb-2 text-sm text-[#16f2b3]'>
          {`${blog.reading_time_minutes} Min Read`}
        </p>

        <p className='text-sm lg:text-base text-[#d3d8e8] pb-3 lg:pb-6 line-clamp-3'>
          {blog.description}
        </p>
      </div>
    </div>
  );
}

// Main Blog Page Component
export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#0d1224] py-8 px-4">
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-2xl rounded-md">
            My Blogs
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
        {blogs.map((blog) => (
          blog?.cover_image && <BlogCard blog={blog} key={blog.id} />
        ))}
      </div>
    </div>
  );
}