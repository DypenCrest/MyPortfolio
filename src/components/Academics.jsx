import AcademicList from "./Academics/AcademicList";

const Academics = () => {
  return (
    <section id="academics" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}

        <div className="max-w-3xl">
          <span className="text-orange-500 font-medium tracking-[0.25em] uppercase">
            Academics
          </span>
          <p className=" text-gray-400 my-8">
            Here are some of my academic achievements and qualifications.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <AcademicList />
        </div>
      </div>
    </section>
  );
};

export default Academics;
