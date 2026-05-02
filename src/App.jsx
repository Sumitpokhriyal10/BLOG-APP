import { useEffect, useState } from "react";
import "./App.css";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000"; function App() {
const [posts, setPosts] = useState([]); const [title, setTitle] = useState("");
const [content, setContent] = useState(""); const [editingId, setEditingId] = useState(null);

// Fetch all posts
const fetchPosts = async () => {
const res = await fetch(`${API}/posts`); const data = await res.json();
setPosts(data);
};

useEffect(() => { fetchPosts();
}, []);

// Create or Update post
const handleSubmit = async (e) => { e.preventDefault();

const method = editingId ? "PUT" : "POST"; const url = editingId
? `${API}/posts/${editingId}` 
: `${API}/posts`;

await fetch(url, { method,
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({ title, content }),
});

setTitle("");
setContent("");
setEditingId(null); fetchPosts();
};

// Edit post
const handleEdit = (post) => { setTitle(post.title);
setContent(post.content); setEditingId(post._id);
};

// Delete post
const handleDelete = async (id) => { await fetch(`${API}/posts/${id}`, { method: "DELETE",
});

fetchPosts();
};

return (
<div className="container">
<h1>Blog App</h1>

{/* Form */}
<form onSubmit={handleSubmit}>
<input type="text"
placeholder="Enter Blog Title" value={title}
onChange={(e) => setTitle(e.target.value)} required
style={{
width: "100%",
marginBottom: "10px", padding: "10px", 
}}
/>

<textarea
placeholder="Enter Blog Content" value={content}
onChange={(e) => setContent(e.target.value)} required
style={{
width: "100%",
marginBottom: "10px", padding: "10px",
height: "100px",
}}
/>

<button type="submit">
{editingId ? "Update Post" : "Add Post"}
</button>
</form>

<hr />

{/* Posts List */}
{posts.length === 0 ? (
<p>No blog posts available.</p>
) : (
posts.map((post) => (
<div key={post._id} className="post">
<h3>{post.title}</h3>
<p>{post.content}</p>

<button onClick={() => handleEdit(post)}> Edit
</button>

<button onClick={() => handleDelete(post._id)}> Delete
</button>
</div>
))
)}
</div>
);
}

export default App; 
