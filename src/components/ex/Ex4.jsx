import React, { useState } from "react";
// FUNCTION: Expandable text component
// FEATURE: Click to expand/collapse text
export default function Ex4() {
  const [expanded, setExpanded] = useState(false);
  // NOTE: Fully paragraph
  const text = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.`;
  const shortLength = 100;
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <p className="text-gray-800 text-2xl font-serif mb-4">
        {expanded
          ? text
          : text.slice(0, shortLength) +
            (text.length > shortLength ? "..." : "")}
      </p>
      {text.length > shortLength && (
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Less" : "More"}
        </button>
      )}
    </div>
  );
}
