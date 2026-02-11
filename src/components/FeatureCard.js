import React from "react";

function FeatureCard({ title, text }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow p-4 h-100 text-center">
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default FeatureCard;
