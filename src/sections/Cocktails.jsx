import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import cocktailLeftLeaf from "../assets/images/cocktail-left-leaf.png";
import cocktailRightLeaf from "../assets/images/cocktail-right-leaf.png";
import { cocktailLists, mockTailLists } from "../constants/index";
const Cocktails = () => {
  useGSAP(() => {
    const cocktailTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#cocktails",
        start: "top 30%",
        end: "bottom 80%",
        scrub: true,
      },
    });

    cocktailTimeline
      .from("#c-left-leaf", { x: -100, y: 100 }, 0)
      .from("#c-right-leaf", { x: 100, y: 100 }, 0);
  });
  return (
    <section id="cocktails" className="noisy glow">
      {/* overlay */}
      <img src={cocktailLeftLeaf} alt="cocktailLeftLeaf" id="c-left-leaf" />
      <img src={cocktailRightLeaf} alt="cocktailRightLeaf" id="c-right-leaf" />
      {/* end of overlay */}
      <article className="list xl:px-10">
        <div className="popular">
          <h2>Most Popular Cocktails:</h2>
          <ul>
            {cocktailLists.map((drink) => (
              <li key={drink.name}>
                <div className="md:me-28">
                  <h3>{drink.name}</h3>
                  <p>
                    {drink.country} | {drink.detail}
                  </p>
                </div>
                <span>- {drink.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="loved">
          <h2>Most Loved Mocktails:</h2>
          <ul>
            {mockTailLists.map((drink) => (
              <li key={drink.name}>
                <div className="me-28">
                  <h3>{drink.name}</h3>
                  <p>
                    {drink.country} | {drink.detail}
                  </p>
                </div>
                <span>- {drink.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
};

export default Cocktails;
