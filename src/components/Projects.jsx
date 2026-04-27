import React from "react";
import { Zoom } from "react-awesome-reveal";
import { useNavigate } from "react-router";
import { projects } from "../assets/data/projectData";

const Projects = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full">
      <div className="project-section flex flex-col sm:flex-row items-center px-5 h-full w-full py-12 ">
        <div className="flex flex-col items-center sm:items-start sm:justify-evenly w-full h-full gap-4 ">
          <h2 className="text-4xl md:text-5xl text-orange-500">PROJECTS</h2>
          <div className="w-full text-end">
            <span
              onClick={() => {
                navigate("projects");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="text-zinc-300 font-semibold hover:text-orange-400 cursor-pointer underline"
            >
              View All
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, index) => (
              <Zoom key={project.title + index}>
                <div
                  className="group bg-[#0c0c0c] rounded-2xl border border-red-500/20 
hover:border-red-500/60 transition-all duration-300 
hover:shadow-[0_0_40px_rgba(255,115,0,0.2)] overflow-clip"
                >
                  <div className="flex flex-col justify-center items-center w-full ">
                    <div className="overflow-hidden rounded-xl mb-4">
                      <img
                        src={project.img}
                        className="w-full h-48 object-cover 
    group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="bg-[#211d1d] w-full p-2">
                      {" "}
                      <div className="break-all whitespace-normal">
                        <h2 className="text-xl font-semibold text-white mb-2">
                          {project.title}
                        </h2>
                        <p className="h-[120px] text-xs sm:text-sm  overflow-auto text-zinc-400">
                          {project.desc}
                        </p>
                      </div>
                      <div className="flex flex-col md:flex-row md:justify-between gap-2 w-full">
                        <a href={project.git} target="_blank">
                          <button className="border-[3px] hover:bg-white hover:border-white hover:text-[#202020] border-orange-400 text-zinc-200 rounded-2xl py-2 text-sm w-full lg:w-32 ">
                            Github
                          </button>
                        </a>
                        <a href={project.demo} target="_blank">
                          <button className=" bg-orange-500  hover:bg-transparent border-[3px] border-orange-500  text-zinc-200 rounded-2xl py-2 text-sm w-full lg:w-32 ">
                            Preview
                          </button>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Zoom>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
