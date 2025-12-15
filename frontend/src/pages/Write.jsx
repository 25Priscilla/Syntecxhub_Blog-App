import axios from "axios";
import { useState } from "react";
import "./Write.css";

export default function Write() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/api/posts", {
      title,
      desc,
      username: "admin",
    });
    alert("🎉 Blog Published!");
  };

  return (
    <div className="write">
      <h1>Create a Blog ✨</h1>
      <input
        placeholder="Blog Title"
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Write something amazing..."
        onChange={e => setDesc(e.target.value)}
      />
      <button onClick={handleSubmit}>Publish 🚀</button>
    </div>
  );
}
