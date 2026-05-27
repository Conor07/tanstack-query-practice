import { useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";

type PostsListProps = {};

type Post = {
  id: number;
  title: string;
  body: string;
};

const PostsList: React.FC<PostsListProps> = ({}) => {
  const fetchPosts = async (): Promise<Post[]> => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=5",
    );

    return response.json();
  };

  const {
    data: posts,
    isLoading,
    isFetching,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    staleTime: 30 * 1000, // 30 seconds, cache will be considered fresh for 30 seconds so it won't refetch when component remounts within this time frame
    gcTime: 10 * 1000, // 10 seconds, cache will be garbage collected after 10 seconds of being unused
    refetchOnWindowFocus: true, // refetch data when window regains focus, default is true, can be set to false to disable this behavior. staleTime must be set for this to work, otherwise it will refetch every time window regains focus regardless of cache freshness. With staleTime set, it will only refetch if cache is stale when window regains focus.
    refetchOnReconnect: true, // refetch data when browser regains network connection, default is true, can be set to false to disable this behavior. staleTime must be set for this to work, otherwise it will refetch every time network connection is regained regardless of cache freshness. With staleTime set, it will only refetch if cache is stale when network connection is regained.
    // refetchInterval: 5 * 1000, // 5 seconds, refetch data every 5 seconds, can be set to false to disable this behavior. staleTime must be set for this to work, otherwise it will refetch every 5 seconds regardless of cache freshness. With staleTime set, it will only refetch every 5 seconds if cache is stale.
  });

  return (
    <div>
      <h2>Posts</h2>

      {isLoading && <p>Loading...</p>}

      {error && <p>Error: {error.message}</p>}

      <ul>
        {posts?.map((post) => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

type CachingExampleProps = {};

const CachingExample: React.FC<CachingExampleProps> = ({}) => {
  const [showPostsList, setShowPostsList] = React.useState<boolean>(false);

  const togglePostsList = () => {
    setShowPostsList((prev) => !prev);
  };

  const queryClient = useQueryClient();

  const invalidatePostsCache = () => {
    queryClient.invalidateQueries({ queryKey: ["posts"] });
  };

  return (
    <div>
      <h2>Caching Example</h2>

      <button onClick={invalidatePostsCache}>Invalidate Query Cache</button>

      <button onClick={togglePostsList}>
        {showPostsList ? "Hide Posts List" : "Show Posts List"}
      </button>

      {showPostsList && <PostsList />}
    </div>
  );
};

export default CachingExample;
