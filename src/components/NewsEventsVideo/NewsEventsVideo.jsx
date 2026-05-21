import React from 'react'
import NewsEvents from './NewsEvents/NewsEvents'
import PromotionalVideo from './PromotionalVideo/PromotionalVideo'

export default function NewsEventsVideo() {
  return (
    <div className="news-events-videos-main-sec">
        <div className="container">
            <div className="row p-0 m-0">
                <div className="col-lg-6 col-md-6 col-sm-12">
                    <NewsEvents />
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12">
                    <PromotionalVideo />
                </div>
            </div>
        </div>
    </div>
  )
}
