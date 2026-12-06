import { educationData } from "../../assets/data/educationData.js";

const AcademicList = () => {
  return (
    <div className="relative">
      {/* Timeline */}

      <div className="absolute left-3 top-0 h-full w-px bg-zinc-700 md:left-28" />

      <div className="space-y-10">
        {[...educationData]?.reverse().map((item, index) => (
          <div
            key={item.id || index}
            className="group relative flex flex-col md:flex-row gap-6"
          >
            {/* Dot */}

            <span className="absolute left-1 md:left-[126px] top-2 h-4 w-4 rounded-full bg-orange-500 " />

            {/* Date */}

            <div className=" pl-8 md:pl-0 md:w-28 shrink-0 flex md:flex-col uppercase tracking-wide align-middle items-baseline">
              <span
                className={`text-sm   ${index === 0 ? "text-orange-400" : "text-zinc-500"}  font-semibold`}
              >
                {item.endYear}
              </span>
              <span className="text-zinc-500 text-sm mt-1 block md:hidden">
                {" "}
                -{" "}
              </span>
              {item.startYear && (
                <p className="text-zinc-500 text-sm mt-1"> {item.startYear}</p>
              )}
            </div>

            {/* Card */}

            <div className="flex-1 rounded-2xl border border-zinc-800 bg-[#181818] p-6 transition duration-300 hover:border-orange-500/40 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(249,115,22,.15)]">
              <h3 className="text-xl font-semibold text-white group-hover:text-orange-400 transition">
                {item?.course}
              </h3>

              {item.institution && (
                <p className="mt-1 text-orange-300">{item.institution}</p>
              )}

              {/* <p className="mt-5 leading-7 text-zinc-400">{item.desc}</p> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcademicList;
