import React from 'react';

const servicesData = [
  { icon: '/images/h1-icon-img-3.png', title: 'Recycled' },
  { icon: '/images/h1-icon-img-2.png', title: 'Cmyk' },
  { icon: '/images/h1-icon-img-7.png', title: 'Branding' },
  { icon: '/images/h1-icon-img-4.png', title: 'Printing' },
  { icon: '/images/h1-icon-img-1.png', title: 'Silk screen' },
  { icon: '/images/h1-icon-img-6.png', title: 'Booklet' },
  { icon: '/images/h1-icon-img-5.png', title: 'Design' },
  { icon: '/images/h1-icon-img-8.png', title: 'Packaging' }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="services-inner">
        <div className="services-row">
          {servicesData.map((service, idx) => (
            <div key={idx} className="service-item">
              <div className="service-icon-box">
                <img src={service.icon} alt={service.title} width="29" height="29" />
              </div>
              <div className="service-item-content">
                <h5 className="service-item-title">{service.title}</h5>
                <p className="service-item-desc">Lorem ipsum dolor sit amet adipiscing, eiusmod tempor incididunt labore dolore magna aliqua enim minim veniam.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
