
"use client";

import dynamic from "next/dynamic";

const ProjectsSlider = dynamic(
  () => import("./ProjectsSlider"),
  {
    ssr: false,
    loading: () => null,
  }
);

export default function ProjectsSliderLoader() {
  return <ProjectsSlider />;
}
