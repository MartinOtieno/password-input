import React from "react";
import PasswordInput from "./components/PasswordInput";
import SubmitButton from "./components/SubmitButton";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Password Security Test</h2>
      <PasswordInput />
      <SubmitButton />
    </div>
  );
}
