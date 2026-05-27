import { useState } from "react";
import QueryExample from "./components/QueryExample";
import MutationExample from "./components/MutationExample";
import CachingExample from "./components/CachingExample";
import OptimisticQueryExample from "./components/OptimisticQueryExample";
import PaginationExample from "./components/PaginationExample";
import InfiniteQueryExample from "./components/InfiniteQueryExample";

function App() {
  const [showQueryExample, setShowQueryExample] = useState<boolean>(false);
  const [showMutationExample, setShowMutationExample] =
    useState<boolean>(false);
  const [showCachingExample, setShowCachingExample] = useState<boolean>(false);
  const [showOptimisticQueryExample, setShowOptimisticQueryExample] =
    useState<boolean>(false);
  const [showPaginationExample, setShowPaginationExample] =
    useState<boolean>(false);
  const [showInfiniteQueryExample, setShowInfiniteQueryExample] =
    useState<boolean>(false);

  return (
    <>
      <button onClick={() => setShowQueryExample(!showQueryExample)}>
        {showQueryExample ? "Hide Query Example" : "Show Query Example"}
      </button>

      <button onClick={() => setShowMutationExample(!showMutationExample)}>
        {showMutationExample
          ? "Hide Mutation Example"
          : "Show Mutation Example"}
      </button>

      <button onClick={() => setShowCachingExample(!showCachingExample)}>
        {showCachingExample ? "Hide Caching Example" : "Show Caching Example"}
      </button>

      <button onClick={() => setShowOptimisticQueryExample((prev) => !prev)}>
        {showOptimisticQueryExample
          ? "Hide Optimistic Query Example"
          : "Show Optimistic Query Example"}
      </button>

      <button onClick={() => setShowPaginationExample((prev) => !prev)}>
        {showPaginationExample
          ? "Hide Pagination Example"
          : "Show Pagination Example"}
      </button>

      <button onClick={() => setShowInfiniteQueryExample((prev) => !prev)}>
        {showInfiniteQueryExample
          ? "Hide Infinite Query Example"
          : "Show Infinite Query Example"}
      </button>

      {showQueryExample && <QueryExample />}

      {showMutationExample && <MutationExample />}

      {showCachingExample && <CachingExample />}

      {showOptimisticQueryExample && <OptimisticQueryExample />}

      {showPaginationExample && <PaginationExample />}

      {showInfiniteQueryExample && <InfiniteQueryExample />}
    </>
  );
}

export default App;
