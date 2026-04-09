import { useState } from "react";
import API from "../services/api";

function CreateContent() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [isPremium, setIsPremium] = useState(false);

  const handleSubmit = async () => {
    try {
      await API.post("/content/", {
        title,
        description,
        content,
        is_premium: isPremium,
      });

      alert("Content Created");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Create Content</h2>

      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <br /><br />

      <input placeholder="Description" onChange={(e) => setDescription(e.target.value)} />
      <br /><br />

      <input placeholder="Content" onChange={(e) => setContent(e.target.value)} />
      <br /><br />

      <label>
        Premium:
        <input type="checkbox" onChange={(e) => setIsPremium(e.target.checked)} />
      </label>

      <br /><br />

      <button onClick={handleSubmit}>Create</button>
    </div>
  );
}

export default CreateContent;