import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import abt1 from "../assets/images/abt1.png";
import abt2 from "../assets/images/abt2.png";
import abt3 from "../assets/images/abt3.png";
import abt4 from "../assets/images/abt4.png";
import abt5 from "../assets/images/abt5.png";

const About = () => {
  useGSAP(() => {
    const titleSplit = new SplitText("#about h2", {
      type: "words",
    });
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top bottom",
      },
    });

    scrollTimeline
      .from(titleSplit.words, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.02,
      })
      .from(
        ".top-grid article , .bottom-grid article",
        {
          y: 200,
          opacity: 0,
          duration: 1,
          ease: "power1.inOut",
          stagger: 0.04,
        },
        "-=0.5"
      );
  });
  return (
    <section id="about" className="overflow-hidden glow">
      <div className=" md:px-5 xl:px-10 px-5">
        <div className="content">
          <article className="md:col-span-8">
            <p className="badge">Best Cocktails</p>
            <h2>
              Where every detail matters{" "}
              <span className="text-white font-bold">-</span> from muddle to
              garnish
            </h2>
          </article>
          <article className="sub-content">
            <p>
              Every cocktail we serve is a reflection of our obsession with
              detail — from the first muddle to the final garnish. That care is
              what turns a simple drink into something truly memorable.{" "}
            </p>
            <div>
              <p className="md:text-3xl text-xl font-bold">
                <span>4.5</span>/5
              </p>
              <p className="text-sm text-white-100">
                More than +12000 customers
              </p>
            </div>
          </article>
        </div>
        <div className="top-grid">
          <article className="md:col-span-2 lg:col-span-3">
            <img src={abt1} alt="abt1" />
          </article>
          <article className="md:col-span-2 lg:col-span-6">
            <img src={abt2} alt="abt2" />
          </article>{" "}
          <article className="md:col-span-4 h-75  lg:h-auto lg:col-span-3">
            <img src={abt5} alt="abt3" className="object-top" />
          </article>
        </div>
        <div className="bottom-grid">
          <article className="md:col-span-6">
            <img src={abt4} alt="abt4" />
          </article>
          <article className="md:col-span-4">
            <img src={abt3} alt="abt5" />
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
