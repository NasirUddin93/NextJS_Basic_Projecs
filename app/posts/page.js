"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Home() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    async function fetchPosts() {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts")
      const data = await res.json()
      setPosts(data)
    }
    fetchPosts()
  }, [])

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Latest Posts</h2>

      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 w-full p-2 border rounded"
      />

      <div className="grid gap-4">
        {filteredPosts.slice(0, 20).map((post) => (
          <div key={post.id} className="p-4 bg-white shadow rounded">
            <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
            <p className="text-gray-700">{post.body.substring(0, 80)}...</p>
            <Link
              href={`/posts/${post.id}`}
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
