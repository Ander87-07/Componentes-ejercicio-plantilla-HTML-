import React from "react";

export default function Interests() {
  const tags = [
    "News",
    "W3Schools",
    "Labels",
    "Games",
    "Friends",
    "Games",
    "Friends",
    "Food",
    "Design",
    "Art",
    "Photos",
  ];

  return (
    <div className="w3-card w3-round w3-white w3-hide-small">
      <div className="w3-container">
        <p>Interests</p>
        <p>
          {tags.map((tag, i) => (
            <span
              key={i}
              className={`w3-tag w3-small w3-theme-${i + 1} w3-margin-right`}
            >
              {tag}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
