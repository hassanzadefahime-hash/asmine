
import "./project.css";
import ProjectsSliderLoader from "@/component/projects/ProjectsSliderLoader";

export default function Projects() {
  return (
    <div className="flex flex-col h-dvh content-between">
      <div className="flex min-h-1/11 justify-center items-end md:mt-8">
        <p className="md:text-5xl text-xl text-white-100 font-dancing align-text-bottom text-shadow-lg/50">
          Portfolio
        </p>
      </div>

      <ProjectsSliderLoader />
    </div>
  );
}
