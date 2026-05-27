import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

type QueryExampleProps = {};

type Post = {
  id: number;
  title: string;
  body: string;
};

const QueryExample: React.FC<QueryExampleProps> = ({}) => {
  const [isLoadData, setIsLoadData] = useState<boolean>(false);

  const fetchPosts = async (): Promise<Post[]> => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=5",
    );

    return response.json();
  };

  const {
    data: posts,
    error,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    enabled: isLoadData,
  });

  return (
    <div className="section">
      <h2>Introduction and Setup</h2>

      {isLoading && <p>Loading...</p>}

      {error && (
        <p>Error: {error instanceof Error ? error.message : "Unknown error"}</p>
      )}

      {!isLoadData && (
        <button onClick={() => setIsLoadData(true)}>Load Data</button>
      )}

      <button onClick={() => refetch()}>Refetch Data</button>

      {posts && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default QueryExample;
