import React from 'react';

const testimonialsData = [
  {
    quote: 'Sed a mauris sit amet urna posuere porta nec in libero. Maecenas a facilisis arcu, eu aliquet neque. Nam quis dictum ipsum, quis dapibus nunc sed.',
    name: 'Amanda Doe',
    role: 'Designer',
    avatar: '/images/h1-testimonials-1.png'
  },
  {
    quote: 'Donec vel magna rhoncus tellus ultricies tristique. Proin et cursus nibh. Ut eu neque et dui dapibus laoreet sit amet id urna. Morbi odio enim. Cras in.',
    name: 'Bella Mathis',
    role: 'Designer',
    avatar: '/images/h1-testimonials-2.png'
  },
  {
    quote: 'Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec et tempor augue. Praesent sagittis metus id est varius ut.',
    name: 'Angela Randall',
    role: 'Designer',
    avatar: '/images/h1-testimonials-3.png'
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section-new">
      <div className="testimonials-header">
        <h2 className="testimonials-heading">They <span className="testimonials-heading-last">said</span></h2>
        <p className="testimonials-subheading">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In cursus ultrices nibh ut</p>
      </div>
      <div className="testimonials-grid">
        {testimonialsData.map((item, idx) => (
          <div key={idx} className="testimonial-card-new">
            <div className="testimonial-card-top">
              <div className="testimonial-avatar-wrap">
                <img src={item.avatar} alt={item.name} className="testimonial-avatar-img" width="59" height="59" />
              </div>
              <div className="testimonial-author-info">
                <h6 className="testimonial-author-name">{item.name}</h6>
                <div className="testimonial-author-role">{item.role}</div>
              </div>
            </div>
            <p className="testimonial-text-new">{item.quote}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
