import React from "react";
import "./ArticleCard.css";

function ArticleCard({ article }) {
  return (
    <div className="card">
      <div className="card-image-wrap">
        <img src={article.image} alt={article.title} className="card-image" />
        <span className="card-badge">{article.category}</span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{article.title}</h3>
        <p className="card-description">{article.description}</p>

        <div className="card-states">
          {article.states.slice(0, 3).map((state) => (
            <span key={state} className="card-state-tag">
              {state}
            </span>
          ))}
        </div>

        <div className="card-footer">
          <span className="card-meta">📅 {article.date}</span>
          <span className="card-meta">⏱ {article.readTime}</span>
        </div>
      </div>
    </div>
  );
}

export default ArticleCard;
