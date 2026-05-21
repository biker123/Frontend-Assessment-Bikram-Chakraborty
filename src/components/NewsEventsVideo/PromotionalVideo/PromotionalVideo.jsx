import React from "react";
import { promotionalVideosData } from "./PromoVideoData";

export default function PromotionalVideo() {
  return (
    <div className="promotional-video-sec-inr">
      <h2>Promotional Video</h2>

      <div className="promo-videos-inr-sec">
        {promotionalVideosData?.map((curVideo) => (
          <div key={curVideo.id}>
            <h3>{curVideo.title}</h3>
            <iframe
              width="100%"
              height="360"
              src={curVideo.videoUrl}
              title={curVideo.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
}
