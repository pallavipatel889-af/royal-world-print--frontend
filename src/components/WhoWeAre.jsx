import React, { useState } from 'react';

const accordionData = [
  {
    title: 'ORDERS, DELIVERY & RETURNS',
    content: 'Etiam finibus ullamcorper libero sed vestibulum. Morbi elementum, augue nec ullamcorper consectetur, ante enim varius risus, vitae dapibus felis velit sit amet sapien. Quisque eros enim, congue ac ante in, eleifend consectetur quam.'
  },
  {
    title: 'GIFT CERTIFICATE & REGISTRY',
    content: 'Donec posuere ligula id magna tincidunt interdum. Sed sit amet risus a erat aliquet interdum non non ante. Ut accumsan a eros sed dapibus. Aenean faucibus mi in diam porta, sit amet tempor purus vulputate. Praesent quis.'
  },
  {
    title: 'OTHER QUESTIONS',
    content: 'Curabitur commodo, orci et pharetra iaculis, nibh lorem ultricies libero, sit amet rutrum enim neque tristique ante. Vivamus a lorem non dolor maximus mollis. Vivamus vel diam eu tellus vestibulum pharetra. Pellentesque sed ultricies est.'
  },
  {
    title: 'PRESALE QUESTIONS',
    content: 'Sed ligula ligula, fringilla et dapibus sed, placerat hendrerit leo. Ut nibh diam, tincidunt sed facilisis ac, aliquam et elit. Proin euismod dapibus neque eget suscipit. Ut eu felis a urna volutpat posuere. Maecenas at magna nisi.'
  }
];

const WhoWeAre = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="who-we-are" className="who-we-are-section">
      <div className="who-we-are-container">
        {/* Left Side: Accordion */}
        <div className="wwa-accordion-col">
          <div className="accordion-list">
            {accordionData.map((item, idx) => (
              <div
                key={idx}
                className={`wwa-accordion-item${activeIndex === idx ? ' active' : ''}`}
              >
                <button
                  className="wwa-accordion-header"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={activeIndex === idx}
                >
                  <span className="wwa-accordion-title">{item.title}</span>
                  <span className="wwa-accordion-icon">
                    {activeIndex === idx ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14" strokeLinecap="round"/></svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14" strokeLinecap="round"/></svg>
                    )}
                  </span>
                </button>
                <div
                  className="wwa-accordion-content"
                  style={{ maxHeight: activeIndex === idx ? '200px' : '0' }}
                >
                  <div className="wwa-accordion-body">
                    <p>{item.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Who We Are text + contact form */}
        <div className="wwa-content-col">
          <h2 className="wwa-title">Who we <span className="wwa-title-last">are</span></h2>
          <p className="wwa-subtitle">Phasellus vel sollicitudin est. Etiam dapibus tellus odio vitae augue nulla ut velit</p>
          <p className="wwa-desc">
            Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam. Integer vulputate lacus sollicitudin lectus efficitur, et convallis turpis egestas. Mauris porttitor. Curabitur eu imperdiet massa.
          </p>
          <a href="#portfolio" className="wwa-btn">See more</a>

          {/* Contact Form */}
          <form className="wwa-contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="wwa-form-row">
              <input type="text" placeholder="Your Name *" className="wwa-input" required />
              <input type="email" placeholder="Email" className="wwa-input" required />
            </div>
            <input type="text" placeholder="Subject" className="wwa-input wwa-input-full" />
            <textarea placeholder="Message" className="wwa-textarea" rows="4"></textarea>
            <button type="submit" className="wwa-submit-btn">Submit</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
