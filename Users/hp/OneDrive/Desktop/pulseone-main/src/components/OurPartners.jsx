import "./ourpartners.css";

const OurPartners = () => {
  const partners = [
    { id: 1, logo: "/carepay.webp", name: "CarePay" },
    // { id: 2, logo: "/fibe.png", name: "Fibe" },
    { id: 2, logo: "/agilus.webp", name: "Agilus" },
    { id: 3, logo: "/medisys.webp", name: "Medisys" },
  ];

  return (
    <section className="partners-section">
      <div className="partners-container">
        <div className="title-container">
          <h1 className="partners-title">Our Partners</h1>
        </div>
        
        <div className="slider">
          <div className="logos">
            {partners.map((partner) => (
              <div key={partner.id} className="logo-item">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="partner-logo"
                />
              </div>
            ))}
          </div>
          <div className="logos">
            {partners.map((partner) => (
              <div key={`duplicate-${partner.id}`} className="logo-item">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="partner-logo"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPartners;