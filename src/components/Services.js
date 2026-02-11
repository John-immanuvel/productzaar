import React from "react";
import FeatureCard from "./FeatureCard";

function Services() {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Our Services</h2>

      <div className="row">
        <FeatureCard
          title="Web Development"
          text="Modern responsive websites using React."
        />
        <FeatureCard
          title="UI/UX Design"
          text="Clean and professional interface design."
        />
        <FeatureCard
          title="Performance"
          text="Fast loading optimized applications."
        />
      </div>
    </div>
  );
}

export default Services;
