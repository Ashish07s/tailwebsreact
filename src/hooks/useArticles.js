import { useState, useEffect } from "react";
import articles from "../data/articles";

// Simulates an API fetch with a loading delay
function useArticles() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      try {
        setData(articles);
        setLoading(false);
      } catch (err) {
        setError("Failed to load articles.");
        setLoading(false);
      }
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  return { data, loading, error };
}

export default useArticles;
