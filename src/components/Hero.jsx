import { Grid2 } from "@mui/material";
import { Slide, Zoom } from "react-awesome-reveal";
import { headerData } from "../assets/data/headerData";
import { socialData } from "../assets/data/socialData";

const Hero = () => {
  return (
    <section className="min-h-dvh bg-[radial-gradient(circle_at_30%_30%,#860114,#0A0000)]">
      <Grid2
        container
        spacing={4}
        alignItems="center"
        className="max-w-7xl mx-auto min-h-dvh px-6 lg:px-16 "
      >
        {/* Image */}
        <Grid2 size={{ xs: 12, md: 6 }}>
          <div className="flex justify-center">
            <img
              src={headerData.image}
              alt={headerData.name}
              className="w-[260px] sm:w-[340px] md:w-[420px] lg:w-[520px] object-contain"
            />
          </div>
        </Grid2>

        {/* Content */}
        <Grid2 size={{ xs: 12, md: 6 }}>
          <div className="flex flex-col gap-5 text-center md:text-left">
            <div>
              <h6 className="text-gray-300 text-sm">{headerData.title}</h6>

              <h1 className="text-4xl lg:text-6xl font-bold text-white">
                {headerData.name}
              </h1>
            </div>

            <p className="text-gray-300 leading-8 max-w-xl">
              {headerData.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Zoom>
                <a href={headerData.resumePdf}>
                  <button className="border-2 border-orange-500 text-orange-500 hover:bg-white hover:text-black px-8 py-3 rounded-xl">
                    Download CV
                  </button>
                </a>
              </Zoom>

              <Zoom>
                <button
                  onClick={() =>
                    document
                      .getElementById("foot")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="bg-orange-500 text-black hover:bg-orange-600 px-8 py-3 rounded-xl"
                >
                  Contact
                </button>
              </Zoom>
            </div>

            {/* Social */}
            <Slide>
              <div className="flex gap-5 justify-center md:justify-start mt-6">
                {socialData.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="text-3xl hover:scale-125 duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </Slide>
          </div>
        </Grid2>
      </Grid2>
    </section>
  );
};

export default Hero;
