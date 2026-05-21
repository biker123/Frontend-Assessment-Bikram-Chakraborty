import { useState } from "react";
import { cardsWhyChooseData } from "./WhyChooseUsData";
import ReadMoreImg from "../../assets/read-more.png";

export default function DiamondCardsWhyChoose() {
  const [activeId, setActiveId] = useState(2);

  return (
    <section className="diamond-section-whychoose-main">
      <div className="container">
        <div className="showroom-header-inner-sec why-choose-heading">
          <h2>WELCOME TO MARKHAM INFINITI</h2>
          <p>
            Markham Infiniti is a family-owned business in Toronto that has been
            servicing the GTA market since Infiniti was introduced. Agincourt
            Infiniti was one of the original fifteen Infiniti dealers appointed
            in Canada in 1990, and in October 2007 we relocated to Unionville,
            Ontario under our new name “Markham Infiniti.”
          </p>
        </div>
        <div className="diamond-wrapper">
          <div className="row align-items-center justify-content-center m-0 p-0">
            {cardsWhyChooseData?.map((curCard) => {
              const isActive = activeId === curCard.id;

              return (
                <div className="col-lg-4 col-md-6 col-sm-12 text-center" key={curCard.id}>
                  <div
                    className={`diamond-card text-center ${isActive ? "active-diamond-card-whychoose" : ""}`}
                    onMouseEnter={() => setActiveId(curCard.id)}
                    onMouseLeave={() => setActiveId(null)}
                  >
                    <div className="diamond-inner">
                      <img
                        src={curCard.icon}
                        alt={curCard.title}
                        className="diamond-icon"
                      />

                      <h3>{curCard.title}</h3>

                      <p>{curCard.desc}</p>
                    </div>
                    {isActive && (
                      <>
                        <div className="hover-img-position-active">
                          <img src={curCard.hoverIcon} alt="" />
                        </div>
                        <div className="hover-desc-diamond-cards">
                          <h4>{curCard.hoverTitle}</h4>
                          <p>{curCard.hoverDesc}</p>
                          <button className="read-more">
                            Read More{" "}
                            <span>
                              <img src={ReadMoreImg} alt="Read More" />
                            </span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
