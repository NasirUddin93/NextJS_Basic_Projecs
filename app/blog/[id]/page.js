async function getBlog(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
  return res.json()
}

export default async function BlogPage({ params }) {
  const blog = await getBlog(params.id)

  return (
    <article className="bg-white p-6 rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <p className="text-gray-700">{blog.body}</p>
    </article>
  )
}
