"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Home() {
  const [blogs, setBlogs] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    async function fetchBlogs() {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts")
      const data = await res.json()
      setBlogs(data)
    }
    fetchBlogs()
  }, [])

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  )

//   const str1 = "hack the account";
//   const str2 = "Hack";
//   console.log(str1.includes(str2.toLowerCase()));

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Latest Blogs</h2>

      <input
        type="text"
        placeholder="Search blogs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 w-full p-2 border rounded"
      />

      <div className="grid gap-4">
        {filteredBlogs.slice(0, 20).map((blog) => (
          <div key={blog.id} className="p-4 bg-white shadow rounded">
            <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
            <p className="text-gray-700">{blog.body.substring(0, 80)}...</p>
            <Link
              href={`/blogs/${blog.id}`}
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
