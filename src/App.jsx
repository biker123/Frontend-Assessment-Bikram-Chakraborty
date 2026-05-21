import { useEffect, useState } from "react";
import "./App.css";
import "./Responsive.css";
import Header from "./components/Header/Header";
import HeroSlider from "./components/Hero/HeroSlider";
import ServiceSection from "./components/Services/ServiceSection";
import Showroom from "./components/Showroom/Showroom";
import DiamondCardsWhyChoose from "./components/WhyChooseUs/WhyChooseUs";
import NewsEventsVideo from "./components/NewsEventsVideo/NewsEventsVideo";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const TimerHomepageAfter = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(TimerHomepageAfter);
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader-div"></div>
        <h2 className="loader-text">Loading...</h2>
      </div>
    );
  }
  return (
    <>
      <Header />
      <HeroSlider />
      <ServiceSection />
      <Showroom />
      <DiamondCardsWhyChoose />
      <NewsEventsVideo />
    </>
  );
}

export default App;
