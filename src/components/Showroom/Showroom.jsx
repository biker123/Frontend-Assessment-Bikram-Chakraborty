import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import carsDataShowroom from "./CarData";
import PlusIcon from "../../assets/Plus.png";
import PrevArrow from "../../assets/showroom_arw_left.png";
import NextArrow from "../../assets/showroom_arw_right.png";

export default function Showroom() {
  return (
    <section className="showroom-cars-main-sec">
      <div className="container">
        <div className="showroom-header-inner-sec">
          <h2>MODEL SHOWROOM</h2>
        </div>
        <div className="full-swiper-inr-sec">
          <div className="showroom-arrows">
            <button className="custom-prev">
              <img src={PrevArrow} alt="prev" />
            </button>

            <button className="custom-next">
              <img src={NextArrow} alt="next" />
            </button>
          </div>
          <Swiper
            modules={[Autoplay, Navigation]}
            navigation={{
              prevEl: ".custom-prev",
              nextEl: ".custom-next",
            }}
            spaceBetween={0}
            speed={800}
            //   autoplay={{
            //     delay: 3000,
            //   }}
            autoplay={false}
            loop={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },

              500: {
                slidesPerView: 2,
              },

              768: {
                slidesPerView: 3,
              },

              1100: {
                slidesPerView: 4,
              },
            }}
          >
            {carsDataShowroom?.map((car) => (
              <SwiperSlide key={car.id}>
                <div className="showroom-card">
                  <h2>{car.name}</h2>

                  <img src={car.image} alt={car.name} />

                  <p>Starting at {car.price}</p>

                  <button>
                    <img src={PlusIcon} alt="" />
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
