import Link from "next/link"

async function getBlogs() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  return res.json()
}

export default async function Blog() {
  const blogs = await getBlogs()

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Latest Blogs</h2>
      <div className="grid gap-4">
        {blogs.slice(20, 40).map((blog) => (
          <div key={blog.id} className="p-4 bg-white shadow rounded">
            <h3 className="text-xl font-semibold mb-2">Title: {blog.title}</h3>
            <p className="text-gray-700">body:{blog.body.substring(0, 80)}...</p>
            <Link
              href={`/blog/${blog.id}`}
              className="text-blue-500 hover:underline"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
