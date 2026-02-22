import React, { useState } from "react";

export default function PasswordInput() {
  const [password, setPassword] = useState("");

  // Event handler for input change
  const handleChange = (e) => {
    setPassword(e.target.value);
    console.log("Entering password…");
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      <input
        type="password"
        value={password}
        onChange={handleChange}
        placeholder="Enter your password"
        style={{ padding: "8px", fontSize: "16px" }}
      />
    </div>
  );
}