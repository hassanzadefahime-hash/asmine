
"use client";

import { useProjectInfo } from "./ProjectInfoProvider";

export default function ProjectInfoButton({
  className,
  labelClassName,
}) {
  const { toggleInfo } = useProjectInfo();

  return (
    <button
      className={className}
      onClick={toggleInfo}
      style={{ fontFamily: "arial" }}
    >
      <div className={labelClassName}>
        Info
      </div>
    </button>
  );
}
