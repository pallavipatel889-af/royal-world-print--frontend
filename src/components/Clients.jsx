import React from 'react';

const clientsData = [
  { name: "Amulya mica", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/Amulya-mica.jpg" },
  { name: "Bansi panel final title", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/Bansi-panel-final-title-1.jpg" },
  { name: "crystal", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/crystal.jpg" },
  { name: "CURA SANITARYWARE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/CURA-SANITARYWARE.jpg" },
  { name: "DAMAS LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/DAMAS-LAMINATE.jpg" },
  { name: "DECORA LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/DECORA-LAMINATE.jpg" },
  { name: "DMK PARTICLE BOARD", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/DMK-PARTICLE-BOARD.jpg" },
  { name: "EXPERT PARTCLE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/EXPERT-PARTCLE.jpg" },
  { name: "FASTEN LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/FASTEN-LAMINATE.jpg" },
  { name: "IMPERIO LAMIANTE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/IMPERIO-LAMIANTE.jpg" },
  { name: "LACMA PANEL", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/LACMA-PANEL.jpg" },
  { name: "MARK DECOR", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/MARK-DECOR.jpg" },
  { name: "NELSON LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/NELSON-LAMINATE.jpg" },
  { name: "OM LAMCOAT", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/OM-LAMCOAT.jpg" },
  { name: "REOLAXE LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/REOLAXE-LAMINATE.jpg" },
  { name: "ROSSO LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/ROSSO-LAMINATE.jpg" },
  { name: "ROYALGLOW LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/ROYALGLOW-LAMINATE.jpg" },
  { name: "SUN PARTICLE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/SUN-PARTICLE.jpg" },
  { name: "SUN TOUCH LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/SUN-TOUCH-LAMINATE.jpg" },
  { name: "WELMICA LAMINATE", logo: "https://royalprintworld.com/wp-content/uploads/2023/02/WELMICA-LAMINATE.jpg" }
];

const Clients = () => {
  // Double the clients data for a seamless marquee loop
  const doubledClients = [...clientsData, ...clientsData];

  return (
    <div className="w-full bg-white">
      {/* Banner Section */}
      <section 
        className="about-banner"
        style={{ 
          backgroundImage: "url('https://royalprintworld.com/wp-content/uploads/2022/07/p4-parallax-img1-e1657518942551.jpg')"
        }}
      >
        <div className="about-banner-overlay"></div>
        <h1 className="about-banner-title">OUR CLIENTS</h1>
      </section>

      {/* Content Section */}
      <section className="clients-content-section">
        <div className="clients-container">
          <h2 className="clients-heading">HAPPY CLIENTS</h2>
          <p className="clients-intro-text">
            We emphasize utmost on niche expertise, receiving your brief requirements helps us allocate subject expert for your project. Customer<br className="hidden md:inline" />satisfaction has been a potion to success, so we truly respect our customers for their valuable feedback.
          </p>

          <div className="clients-marquee-container">
            <div className="clients-marquee-track">
              {doubledClients.map((client, index) => (
                <div key={index} className="client-card">
                  <img 
                    src={client.logo} 
                    alt={client.name} 
                    className="client-logo-img" 
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clients;
