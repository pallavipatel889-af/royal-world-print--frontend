import React, { useState, useEffect, useRef } from 'react';

const accordionData = [
  {
    id: 1,
    title: "COMPONENTS OF OUR STATE-OF-THE-ART MANUFACTURING ECOSYSTEM",
    content: (
      <>
        <ol className="about-list">
          <li>Heidelberg SM-74</li>
          <li>End-to-end soft bound and hard bound bindery</li>
        </ol>
        <p className="about-text">
          We transcribe your design ideas and dreams over the paper. Our keen
          understanding of dot gains, screening methods and colour density have
          positioned us as leaders of design and printing solutions. The eminent
          experience gained over the years with a perfect amalgamation of knowledge and
          skill helps us deliver industry competitive results.
        </p>
        <p className="about-text">
          At Royal Print World, we thrive on nurturing business relations through mutual
          understanding and commitment. Our customer-first policies have earned us
          global acknowledgement. Royal Print World, small name in 2015, is today most
          sought-after brand for customised printing services.
        </p>
        <p className="about-text">
          We emphasize utmost on niche expertise, receiving your brief requirements
          helps us allocate subject expert for your project. Customer satisfaction has been
          a potion to success, so we truly respect our customers for their valuable
          feedback.
        </p>
      </>
    )
  },
  {
    id: 2,
    title: "VISION",
    content: (
      <p className="about-text">
        Royal Print World drives over the vision of assimilating cutting-edge printing technology to leverage eminent skill sets for serving our global entities.
      </p>
    )
  },
  {
    id: 3,
    title: "MISSION",
    content: (
      <p className="about-text">
        To deliver the utmost professionalism backed by high quality and creativity to fortify our customer's expectations. Jointly mind storm to materialise ideas that bring equal benefit to our worldwide customers.
      </p>
    )
  }
];

const AboutUs = () => {
  const [activeAccordion, setActiveAccordion] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleAccordion = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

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
        <div className="about-banner-content">
          <h1 className="about-banner-title">ABOUT US</h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="about-content-section" ref={sectionRef}>
        <div className="about-content-grid">
          
          {/* Left Column: Accordion */}
          <div className={`about-col-left transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[50px]'}`}>
            <div className="about-accordion-wrapper">
              {accordionData.map((item) => {
                const isActive = activeAccordion === item.id;
                return (
                  <div key={item.id} className={`about-accordion-item ${isActive ? 'active' : ''}`}>
                    <div
                      className="about-accordion-header"
                      onClick={() => toggleAccordion(item.id)}
                    >
                      <h3 className="about-accordion-title">
                        {item.title}
                      </h3>
                      <span className="about-accordion-icon">
                        {isActive ? '−' : '+'}
                      </span>
                    </div>
                    {isActive && (
                      <div className="about-accordion-body">
                        {item.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Who We Are */}
          <div className={`about-col-right transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[50px]'}`}>
            <h2 className="about-who-title">WHO WE ARE</h2>
            <p className="about-text">
              Royal Print World has attained a stellar reputation of Printers and Binders in Gujarat. 
              A dream to fortify premium printing solutions under state-of-the-art equipment at affordable 
              charges led to the laying of foundations of Royal Print World in 2015.
            </p>
            <p className="about-text">
              An extreme enthusiasm of delivering optimum value propositions by embracing Hi-tech and innovative equipment 
              backed by a colour specialist and experienced workforce. Our remarkable grasp over world-class technology and impeccably 
              sophisticated printing services has helped us reach masses.
            </p>
            <p className="about-text">
              The vivid ecosystem comprising pre-press, post-press equipment and cutting edge quality control labs have earned 
              international recognition. The very philosophy of delivering top-notch quality at affordable prices has helped us set 
              international benchmarks. Implying high speed and innovative printing through the best equipment has been quite a thing at 
              Royal Print World.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default AboutUs;
