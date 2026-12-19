
"use client";

import { createContext, useContext, useState } from "react";

const ProjectInfoContext = createContext(null);

export function ProjectInfoProvider({ children }) {
  const [showInfo, setShowInfo] = useState(false);

  const toggleInfo = () => {
    setShowInfo((prev) => !prev);
  };

  return (
    <ProjectInfoContext.Provider value={{ showInfo, toggleInfo }}>
      {children}
    </ProjectInfoContext.Provider>
  );
}

export function useProjectInfo() {
  const context = useContext(ProjectInfoContext);

  if (!context) {
    throw new Error(
      "useProjectInfo must be used within ProjectInfoProvider"
    );
  }

  return context;
}
