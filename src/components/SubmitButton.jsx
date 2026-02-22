import React from "react";

export default function SubmitButton() {
  // Event handler for mouse entering button
  const handleEnter = () => {
    console.log("Mouse Entering");
  };

  // Event handler for mouse leaving button
  const handleLeave = () => {
    console.log("Mouse Exiting");
  };

  return (
    <button
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
    >
      Submit Password
    </button>
  );
}
