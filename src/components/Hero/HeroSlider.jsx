import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import BannerImage from "../../assets/banner.png";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const HeroSlider = () => {
  return (
    <section className="hero-banner-slider-main">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        slidesPerView={1}
        loop={true}
        speed={1200}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={false}
      >
        <SwiperSlide>
          <div className="hero-slide-inr-items">
            <img src={BannerImage} alt="BannerImage" />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="hero-slide-inr-items">
            <img src={BannerImage} alt="BannerImage" />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="hero-slide-inr-items">
            <img src={BannerImage} alt="BannerImage" />
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default HeroSlider;
