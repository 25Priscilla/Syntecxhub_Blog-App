import axios from "axios";
import { useEffect, useState } from "react";
import "./Home.css";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/posts")
      .then(res => setPosts(res.data));
  }, []);

  return (
    <div className="home">
      <h1>Latest Blogs 📰</h1>
      <div className="posts">
        {posts.map(post => (
          <div className="card" key={post._id}>
            <h2>{post.title}</h2>
            <p>{post.desc}</p>
            <span>✍️ {post.username}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
