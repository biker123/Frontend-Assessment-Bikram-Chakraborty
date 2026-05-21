import React from "react";
import { newsEventsData } from "./NewsEventsData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import PrevArrow from "../../../assets/video_left_arw.png";
import NextArrow from "../../../assets/video_right_arw.png";

export default function NewsEvents() {
  return (
    <div className="news-events-inner-sec">
      <div className="news-events-heading-arrow-inr">
        <h2>News And Events</h2>
        <div className="news-events-custom-arrows">
          <button className="custom-prev-news-events">
            <img src={PrevArrow} alt="prev" />
          </button>

          <button className="custom-next-news-events">
            <img src={NextArrow} alt="next" />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        autoplay={{ delay: 4000 }}
        loop
        speed={800}
        spaceBetween={20}
        navigation={{
          prevEl: ".custom-prev-news-events",
          nextEl: ".custom-next-news-events",
        }}
      >
        {newsEventsData?.map((curItem) => (
          <SwiperSlide key={curItem.id}>
            <div className="slider-inner-news-events">
              <h3>{curItem.title}</h3>

              <img src={curItem.image} alt={curItem.title} />

              <p>{curItem.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
