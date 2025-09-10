import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SplitText from "gsap/SplitText"; // ✅ Correct import
import { useRef, useState } from "react";

import leftArrow from "../assets/images/left-arrow.png";
import rightArrow from "../assets/images/right-arrow.png";
import slideLeafLeft from "../assets/images/slider-left-leaf.png";
import slideLeafRight from "../assets/images/slider-right-leaf.png";
import { sliderLists } from "../constants";

const Menu = () => {
  const contentRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index) => {
    const newIndex = (index + sliderLists.length) % sliderLists.length;
    setCurrentIndex(newIndex);
  };

  const getCocktailAt = (indexOffset) =>
    sliderLists[
      (currentIndex + indexOffset + sliderLists.length) % sliderLists.length
    ];

  const currentCocktail = getCocktailAt(0);
  const prevCocktail = getCocktailAt(-1);
  const nextCocktail = getCocktailAt(1);

  // ✅ Register plugin
  gsap.registerPlugin(SplitText);

  useGSAP(() => {
    const titleSplit = new SplitText("#menu .title", { type: "lines" });

    gsap.fromTo(
      titleSplit.lines,
      {
        opacity: 0,
        y: 100,
      },
      {
        duration: 1.8,
        ease: "expo.out",
        stagger: 0.06,
        opacity: 1,
        y: 0,
      }
    );

    gsap.fromTo(
      ".cocktail img",
      {
        opacity: 0,
        scale: 0.75,
        x: -100,
      },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        scale: 1,
        ease: "power1.inOut",
      }
    );

    gsap.fromTo(
      ".details h2",
      {
        y: 100,
        opacity: 0,
        scale: 0.75,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        ease: "power1.inOut",
      }
    );

    gsap.fromTo(
      ".details p",
      {
        y: 100,
        opacity: 0,
        scale: 0.75,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        delay: 0.35,
        ease: "power1.inOut",
      }
    ),
      "-=0.5";
  }, [currentIndex]);

  return (
    <section id="menu" aria-labelledby="menu-heading">
      {/* overlay */}
      <img src={slideLeafLeft} alt="sliderLeafLeft" id="m-left-leaf" />
      <img src={slideLeafRight} alt="sliderLeafRight" id="m-right-leaf" />
      {/* end of overlay */}

      <h2 id="menu-heading" className="sr-only">
        Cocktail Menu
      </h2>

      {/* Navigation tabs */}
      <nav className="cocktail-tabs" aria-label="cocktail navigation">
        {sliderLists.map((cocktail, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              type="button"
              key={cocktail.id}
              onClick={() => goToSlide(index)}
              className={`${
                isActive ? "text-white border-white" : "text-white/50 border/50"
              }`}
            >
              {cocktail.name}
            </button>
          );
        })}
      </nav>

      <div className="content">
        {/* Arrows */}
        <div className="arrows">
          <button
            aria-label={`Go to previous cocktail: ${prevCocktail.name}`}
            type="button"
            className="text-left"
            onClick={() => goToSlide(currentIndex - 1)}
          >
            <span>{prevCocktail.name}</span>
            <img src={rightArrow} alt="right arrow" aria-hidden />
          </button>
          <button
            aria-label={`Go to next cocktail: ${nextCocktail.name}`}
            type="button"
            className="text-left"
            onClick={() => goToSlide(currentIndex + 1)}
          >
            <span>{nextCocktail.name}</span>
            <img src={leftArrow} alt="left arrow" aria-hidden />
          </button>
        </div>

        {/* Cocktail */}
        <div className="cocktail">
          <img
            id={currentCocktail.id}
            src={currentCocktail.image}
            alt={currentCocktail.name}
            className="object-contain"
          />
        </div>

        {/* Recipe */}
        <div className="recipe">
          <article ref={contentRef} className="info">
            <p>Recipes for:</p>
            <p className="title">{currentCocktail.name}</p>
          </article>
          <article className="details">
            <h2>{currentCocktail.title}</h2>
            <p>{currentCocktail.description}</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Menu;
