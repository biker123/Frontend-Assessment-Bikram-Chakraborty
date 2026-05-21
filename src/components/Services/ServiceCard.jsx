const ServiceCard = ({ curItem, activeClick, setActiveClick }) => {
  const handleBoxClick = () => {
    setActiveClick(curItem.id);
  };

  return (
    <div
      onClick={handleBoxClick}
      className={`service-card ${activeClick === curItem.id ? "active-box-hover" : ""}`}
    >
      <div className="circle-services">
        <div className="icon-services">
          <img src={curItem.icon} alt={curItem.title} />
          <h3>{curItem.title}</h3>
        </div>
      </div>
      {activeClick === curItem.id && (
        <div className="active-icons-set">
          <img src={curItem.imageHoverActive} alt="" />
        </div>
      )}
    </div>
  );
};

export default ServiceCard;
