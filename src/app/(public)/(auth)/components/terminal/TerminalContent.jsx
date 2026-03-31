"use client";
import React, { useState, useEffect } from "react";
import TerminalPrompt from "@/app/(public)/(auth)/components/terminal/TerminalPrompt";
import TerminalResponse from "@/app/(public)/(auth)/components/terminal/TerminalResponse";

const TerminalContent = ({ agents }) => {
  const [showResponse, setShowResponse] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowResponse(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-4 font-mono text-sm space-y-4">
      <TerminalPrompt />
      {showResponse && <TerminalResponse agents={agents} />}
    </div>
  );
};

export default TerminalContent;
