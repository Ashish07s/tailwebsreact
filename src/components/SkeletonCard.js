import React from "react";
import "./SkeletonCard.css";

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-img shimmer" />
      <div className="skeleton-body">
        <div className="skeleton-line shimmer" style={{ width: "80%" }} />
        <div className="skeleton-line shimmer" style={{ width: "100%" }} />
        <div className="skeleton-line shimmer" style={{ width: "60%" }} />
        <div className="skeleton-tags">
          <div className="skeleton-tag shimmer" />
          <div className="skeleton-tag shimmer" />
        </div>
        <div className="skeleton-footer">
          <div className="skeleton-line shimmer" style={{ width: "30%" }} />
          <div className="skeleton-line shimmer" style={{ width: "25%" }} />
        </div>
      </div>
    </div>
  );
}

export default SkeletonCard;
