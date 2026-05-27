import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";

type MutationExampleProps = {};

type Post = {
  userId: number;
  title: string;
  body: string;
};

const MutationExample: React.FC<MutationExampleProps> = ({}) => {
  const [title, setTitle] = useState<string>("");
  const [body, setBody] = useState<string>("");

  const createPost = async (newPost: Omit<Post, "id">): Promise<Post> => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPost),
    });

    return response.json();
  };

  const { mutate } = useMutation({
    mutationFn: createPost,
  });

  return (
    <div className="section">
      <h2>Mutation Example</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          marginBottom: "1rem",
          display: "block",
          width: "300px",
          padding: "5px",
        }}
      />

      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        style={{
          marginBottom: "1rem",
          display: "block",
          width: "300px",
          minHeight: "100px",
          padding: "5px",
          resize: "none",
        }}
      />

      <button
        onClick={() =>
          mutate({
            userId: 1,
            title,
            body,
          })
        }
        disabled={!title || !body}
        style={{
          padding: "0.5rem 1rem",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Create Post
      </button>
    </div>
  );
};

export default MutationExample;
