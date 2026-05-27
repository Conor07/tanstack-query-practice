import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";

type OptimisticQueryExampleProps = {};

type Post = {
  id: number;
  title: string;
  body: string;
};

const OptimisticQueryExample: React.FC<OptimisticQueryExampleProps> = ({}) => {
  const queryClient = useQueryClient();

  const fetchPosts = async (): Promise<Post[]> => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=5",
    );

    return response.json();
  };

  const {
    data: posts,
    isLoading,
    error,
    isFetching,
    isPending,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const updatePost = async (post: Post): Promise<Post> => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${post.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(post),
      },
    );

    return response.json();
  };

  const { mutate } = useMutation({
    mutationFn: updatePost,
    onMutate: async (updatedPost: Post) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const previousPosts = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], (oldPosts: Post[] | undefined) => {
        if (!oldPosts) return [updatedPost];

        return oldPosts.map((post) =>
          post.id === updatedPost.id ? updatedPost : post,
        );
      });

      return { previousPosts };
    },
    // If mutation fails, rollback to previous posts using context returned from onMutate
    onError: (err, updatedPost, context) => {
      queryClient.setQueryData(["posts"], context?.previousPosts);
    }, // After mutation either succeeds or fails, refetch posts to ensure data is up to date
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleUpdatePost = (post: Post) => {
    mutate({
      ...post,
      title: post.title + " (updated optimistically)",
    } as Post);
  };

  return (
    <div>
      <h2>Optimistic Query Example</h2>

      {isLoading && <p>Loading...</p>}

      {isFetching && <p>Updating...</p>}

      {isPending && <p>Saving...</p>}

      {error && <p>Error: {error.message}</p>}

      {posts && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <h3>{post.title}</h3>

              <p>{post.body}</p>

              <button onClick={() => handleUpdatePost(post)}>
                Update Post
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OptimisticQueryExample;
