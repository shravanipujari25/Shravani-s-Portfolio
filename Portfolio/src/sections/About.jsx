import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="assets/coding-pov.png"
            alt="Coding workspace illustration"
            className="absolute z-0 pointer-events-none opacity-30 sm:opacity-45 md:opacity-100 scale-[1.5] -right-[4rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="relative z-10 pt-12 sm:pt-16 md:pt-0">
            <p className="headtext">Hi, I'm Shravani Pujari</p>
            <p className="subtext">
              I'm a Computer Science undergraduate pursuing a B.Tech with hands-on experience in backend development and scalable
              systems. Skilled in building RESTful APIs using Node.js, Express, and MongoDB, and implementing secure
              authentication mechanism. Proficient in JavaScript, databases, and system design and currently expanding into full-stack
              development and cloud technologies to build production-ready applications
            </p>
          </div>
          <div className="absolute inset-0 z-[5] pointer-events-none bg-gradient-to-t from-indigo via-indigo/75 to-transparent md:inset-x-0 md:top-auto md:-bottom-4 md:h-1/3 md:bg-gradient-to-t md:from-indigo md:via-transparent" />
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-3xl text-center sm:text-4xl md:text-5xl text-gray-500">
              BUILD. LEARN. CREATE.
            </p>
            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="Node.Js"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="EXPRESS"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="REST API"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="MongoDB"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="POSTGRESQL"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "30deg", top: "70%", left: "70%" }}
              image="assets/logos/mongodb.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "70%", left: "25%" }}
              image="assets/logos/nodejs.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "5%", left: "10%" }}
              image="assets/logos/express.png"
              containerRef={grid2Container}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="relative z-10 w-[68%] sm:w-[58%] md:w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              Based in Maharashtra, India 🇮🇳
              <br/>
               Open to internships, freelance projects, and remote opportunities.
           </p>
          </div>
          <figure className="absolute z-0 pointer-events-none opacity-60 md:opacity-100 left-[45%] sm:left-[35%] md:left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Let's Connect & Build Together
            </p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div className="relative z-10 w-full sm:w-[75%] md:w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext">
              Skilled in Java, JavaScript, Node.js, Express.js,
              PostgreSQL, MongoDB, Supabase and Git,
              with a focus on developing secure and scalable backend applications.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
