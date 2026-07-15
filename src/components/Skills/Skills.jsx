import { skillData } from "../../assets/data/skillData";

const Skills = () => {
  const skills = [...skillData, ...skillData];

  return (
    <div className="relative  overflow-hidden py-6">
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#0f0f0f] to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#0f0f0f] to-transparent z-10" />
      <div className="flex w-max animate-marquee gap-8">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-full "
          >
            <img
              src={skill.logo}
              alt={skill.name}
              className="h-12 w-12 object-contain"
            />

            <span className="text-sm text-zinc-300 whitespace-nowrap">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
