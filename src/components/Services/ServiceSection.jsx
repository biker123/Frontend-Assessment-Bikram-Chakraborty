import { useState } from "react";
import ServiceCard from "./ServiceCard";
import { servicesData } from "./serviceData";

const ServiceSection = () => {
  const [activeClick, setActiveClick] = useState(3);

  return (
    <section className="service-section-main">
      <div className="container">
        <div className="service-wrapper-inner">
          <div className="row">
            {servicesData?.map((item) => (
              <div className="col-lg-3 col-md-6 col-sm-12" key={item.id}>
                <ServiceCard
                  curItem={item}
                  activeClick={activeClick}
                  setActiveClick={setActiveClick}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
