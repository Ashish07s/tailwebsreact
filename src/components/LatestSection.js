import React, { useState } from "react";
import useArticles from "../hooks/useArticles";
import ArticleCard from "./ArticleCard";
import SkeletonCard from "./SkeletonCard";
import "./LatestSection.css";

const CATEGORIES = [
  "What's New",
  "Articles",
  "Whitepapers",
  "Case Studies",
  "Strategy Papers",
  "News & Media",
  "Videos",
  "Newsletter",
];

function LatestSection() {
  const { data, loading, error } = useArticles();
  const [activeCategory, setActiveCategory] = useState("What's New");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter logic
  const filtered = data.filter((article) => {
    const matchesSearch = article.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "What's New" || article.tag === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveCategory("What's New");
  };

  return (
    <section className="latest">
      {/* Section heading */}
      <div className="latest-heading">
        <h2>
          Latest at <span className="latest-brand">eGov</span>
        </h2>
      </div>

      {/* Search bar */}
      <div className="latest-search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="latest-search"
          placeholder="Search articles, whitepapers, case studies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search articles"
        />
        {searchQuery && (
          <button className="search-clear" onClick={() => setSearchQuery("")}>
            ✕
          </button>
        )}
      </div>

      {/* Category filter */}
      <div className="latest-filters" role="group" aria-label="Filter by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "filter-btn--active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="latest-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div className="latest-empty">
          <p className="empty-icon">⚠️</p>
          <h3>Something went wrong</h3>
          <p>{error}</p>
        </div>
      )}

      {/* No results state */}
      {!loading && !error && filtered.length === 0 && (
        <div className="latest-empty">
          <p className="empty-icon">🔍</p>
          <h3>No results found</h3>
          <p>
            We couldn't find anything matching{" "}
            {searchQuery ? `"${searchQuery}"` : "this category"}.
          </p>
          <button className="btn-clear" onClick={handleClearFilters}>
            Clear all filters
          </button>
        </div>
      )}

      {/* Article cards grid */}
      {!loading && !error && filtered.length > 0 && (
        <div className="latest-grid">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {/* See All button */}
      {!loading && filtered.length > 0 && (
        <div className="latest-see-all">
          <button className="btn-see-all">See All →</button>
        </div>
      )}
    </section>
  );
}

export default LatestSection;
