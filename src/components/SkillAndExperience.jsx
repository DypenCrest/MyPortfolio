import Experience from "./Experiences/Experience";
import Skills from "./Skills/Skills";

const SkillAndExperience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}

        <div className="max-w-3xl">
          <span className="text-orange-500 font-medium tracking-[0.25em] uppercase">
            Career
          </span>

          <h2 className="mt-4 text-4xl md:text-6xl font-bold text-white">
            Skills & Experience
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Passionate about crafting beautiful interfaces, scalable frontend
            architecture and seamless digital experiences.
          </p>
        </div>

        {/* Skills */}

        <div className="mt-20">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-zinc-800" />

            <h3 className="text-sm uppercase tracking-[0.35em] text-orange-400">
              Tech Stack
            </h3>

            <div className="h-px flex-1 bg-zinc-800" />
          </div>

          <Skills />
        </div>

        {/* Experience */}

        <div className="mt-24">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h3 className="text-3xl font-semibold text-white">Experience</h3>

              <p className="mt-2 text-zinc-500">
                My professional journey so far.
              </p>
            </div>
          </div>

          <Experience />
        </div>
      </div>
    </section>
  );
};

export default SkillAndExperience;
