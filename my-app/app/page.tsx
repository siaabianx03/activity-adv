"use client";
import { useState, useEffect } from "react";

const API = "https://jsonplaceholder.typicode.com/posts";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function StudentManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  async function getPosts() {
    const res = await fetch(API);
    if (!res.ok) throw new Error("Request failed");
    return await res.json();
  }

  useEffect(() => {
    getPosts().then((data) => setPosts(data.slice(0, 15)));
  }, []);

  async function createPost(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body })
    });
    const newPost = await res.json();
    setPosts([newPost, ...posts]);
    setTitle("");
    setBody("");
  }

  function startEdit(post: Post) {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  }

  async function updatePost(e: React.FormEvent) {
    e.preventDefault();
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body })
    });
    setPosts(posts.map(p => 
      p.id === editId ? { ...p, title, body } : p
    ));
    setEditId(null);
    setTitle("");
    setBody("");
  }

  async function deletePost(id: number) {
    if (!confirm("Delete this post?")) return;
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setPosts(posts.filter(p => p.id !== id));
  }

  return (
    <>
      <h1>Student Manager</h1>

      <div className="form-container">
        <h3>{editId ? "Edit Post" : "Add New Post"}</h3>
        <form onSubmit={editId ? updatePost : createPost}>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Enter content"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
          {editId ? (
            <>
              <button
                type="button"
                onClick={() => { setEditId(null); setTitle(""); setBody(""); }}
              >
                Cancel
              </button>
              <button type="submit">
                Save Changes
              </button>
            </>
          ) : (
            <button type="submit">
              Create Post
            </button>
          )}
        </form>
      </div>

      <ul className="posts-list">
        {posts.map((post) => (
          <li key={post.id} className="post-item">
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <button onClick={() => startEdit(post)}>
              Edit
            </button>
            <button onClick={() => deletePost(post.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
