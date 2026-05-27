import { keepPreviousData, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

type PaginationExampleProps = {};

type Post = {
  id: number;
  title: string;
  body: string;
};

const POSTS_PER_PAGE = 10;

const PaginationExample: React.FC<PaginationExampleProps> = ({}) => {
  const [currentPage, setCurrentPage] = useState(1);

  const fetchPosts = async (page: number): Promise<Post[]> => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${POSTS_PER_PAGE}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    return response.json();
  };

  const {
    data: posts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["posts", currentPage],
    queryFn: () => fetchPosts(currentPage),
    placeholderData: keepPreviousData, // keep showing previous page data while fetching new page data, prevents showing empty state between page transitions
    staleTime: 60 * 1000, // 1 minute, cache will be considered fresh for 1 minute so it won't refetch when component remounts within this time frame
  });

  const totalPosts = 100;

  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <h2>Pagination Example</h2>

      {isLoading && <p>Loading posts...</p>}

      {error && <p>Error: {error.message}</p>}

      {posts && (
        <>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
            }}
          >
            {posts.map((post) => (
              <li
                key={post.id}
                style={{
                  padding: "15px",
                  marginBottom: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  backgroundColor: "#f9f9f9",
                }}
              >
                <h4 style={{ marginTop: 0 }}>
                  {post.id}. {post.title}
                </h4>
                <p>{post.body}</p>
              </li>
            ))}
          </ul>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "8px",
              marginTop: "20px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              style={{
                padding: "8px 12px",
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
                opacity: currentPage === 1 ? 0.5 : 1,
              }}
            >
              Previous
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .slice(
                Math.max(0, currentPage - 2),
                Math.min(totalPages, currentPage + 3),
              )
              .map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  style={{
                    padding: "8px 12px",
                    backgroundColor: currentPage === page ? "#007bff" : "#fff",
                    color: currentPage === page ? "#fff" : "#000",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontWeight: currentPage === page ? "bold" : "normal",
                  }}
                >
                  {page}
                </button>
              ))}

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              style={{
                padding: "8px 12px",
                cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                opacity: currentPage === totalPages ? 0.5 : 1,
              }}
            >
              Next
            </button>
          </div>

          <p
            style={{
              textAlign: "center",
              marginTop: "15px",
              color: "#666",
            }}
          >
            Page {currentPage} of {totalPages}
          </p>
        </>
      )}
    </div>
  );
};

export default PaginationExample;
