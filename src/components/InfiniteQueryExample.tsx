import { useInfiniteQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";

type InfinitequeryExampleProps = {};

type Post = {
  id: number;
  title: string;
  body: string;
};

type PostsResponse = {
  posts: Post[];
  nextPage: number | null;
};

const POSTS_PER_PAGE = 10;

const InfinitequeryExample: React.FC<InfinitequeryExampleProps> = ({}) => {
  const fetchPosts = async ({ pageParam = 1 }): Promise<PostsResponse> => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${pageParam}&_limit=${POSTS_PER_PAGE}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const posts = await response.json();

    // JSONPlaceholder has 100 posts total, so 10 pages
    const nextPage = pageParam * POSTS_PER_PAGE < 100 ? pageParam + 1 : null;

    return {
      posts,
      nextPage,
    };
  };

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ["posts-infinite"],
    queryFn: fetchPosts,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  const [autoFetch, setAutoFetch] = useState(false);

  useEffect(() => {
    if (autoFetch && hasNextPage && !isFetchingNextPage && !isLoading) {
      const timer = setTimeout(() => {
        fetchNextPage();
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [autoFetch, hasNextPage, isFetchingNextPage, isLoading, fetchNextPage]);

  const allPosts = data?.pages.flatMap((page) => page.posts) ?? [];

  return (
    <div>
      <h2>Infinite Query Example</h2>

      {isLoading && <p>Loading initial posts...</p>}

      {error && <p>Error: {error.message}</p>}

      {allPosts.length > 0 && (
        <>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
            }}
          >
            {allPosts.map((post) => (
              <li
                key={post.id}
                style={{
                  padding: "15px",
                  marginBottom: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  backgroundColor: "#f9f9f9",
                  transition: "all 0.2s ease-in-out",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0, 0, 0, 0.1)";
                  e.currentTarget.style.backgroundColor = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.backgroundColor = "#f9f9f9";
                }}
              >
                <h4 style={{ marginTop: 0, marginBottom: "8px" }}>
                  {post.id}. {post.title}
                </h4>
                <p style={{ marginBottom: 0, color: "#666" }}>{post.body}</p>
              </li>
            ))}
          </ul>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "30px",
              gap: "10px",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => setAutoFetch(!autoFetch)}
              style={{
                padding: "12px 24px",
                fontSize: "16px",
                backgroundColor: autoFetch ? "#28a745" : "#6c757d",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {autoFetch ? "🔄 Auto-fetch ON" : "Auto-fetch OFF"}
            </button>

            {!autoFetch && (
              <button
                onClick={() => fetchNextPage()}
                disabled={!hasNextPage || isFetchingNextPage}
                style={{
                  padding: "12px 24px",
                  fontSize: "16px",
                  backgroundColor:
                    !hasNextPage || isFetchingNextPage ? "#ccc" : "#007bff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor:
                    !hasNextPage || isFetchingNextPage
                      ? "not-allowed"
                      : "pointer",
                  fontWeight: "bold",
                }}
              >
                {isFetchingNextPage ? "Loading..." : "Load More"}
              </button>
            )}
          </div>

          <p
            style={{
              textAlign: "center",
              marginTop: "15px",
              color: "#666",
            }}
          >
            Showing {allPosts.length} of 100 posts
            {!hasNextPage && " • All posts loaded"}
          </p>
        </>
      )}
    </div>
  );
};

export default InfinitequeryExample;
