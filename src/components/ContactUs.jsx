import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset form fields
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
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
        <h1 className="about-banner-title">CONTACT US</h1>
      </section>

      {/* Map Section */}
      <section className="pt-[100px] px-5 pb-0 bg-white">
        <div className="max-w-[1550px] mx-auto border border-[#eeeeee] shadow-[0_4px_20px_rgba(0,0,0,0.05)] box-border">
          <iframe 
            loading="lazy" 
            src="https://maps.google.com/maps?q=royal%20printworld%2Cmorbi&t=m&z=13&output=embed&iwloc=near" 
            title="royal printworld,morbi" 
            aria-label="royal printworld,morbi"
            className="w-full h-[350px] border-0 block brightness-[0.93] contrast-[1.08]"
          ></iframe>
        </div>
      </section>

      {/* Contact Details & Form Section */}
      <section className="py-28 md:py-[130px] px-5 pb-[150px] bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            
            {/* Left Column: Info */}
            <div className="flex flex-col">
              <h2 className="text-black font-heading text-4xl md:text-[45px] font-bold leading-[1.1] mb-[25px] tracking-[0.9px] uppercase">
                CONTACT US
              </h2>
              <p className="text-black font-heading text-lg leading-[1.8] mb-[30px]">
                We transcribe your design ideas and dreams over the paper.
              </p>
              
              <div className="mb-[25px]">
                <p className="text-[#6f6f6f] font-heading text-sm md:text-[15px] leading-[1.8] m-0 max-w-[420px]">
                  Plot No. 7/8, Kamdhenu Industrial Estate, Near Asta Ceramic, Jetpar Road, At. Bela, Morbi-363642. (Guj.) INDIA.
                </p>
              </div>

              <div className="mb-[25px]">
                <p className="m-0 leading-[1.8]">
                  <a href="tel:7567524500" className="text-[#6f6f6f] font-heading text-sm md:text-[15px] font-normal no-underline transition-colors duration-300 hover:text-black">+91 75675 24500</a>
                  <br />
                  <a href="tel:9879987377" className="text-[#6f6f6f] font-heading text-sm md:text-[15px] font-normal no-underline transition-colors duration-300 hover:text-black">+91 98799 87377</a>
                </p>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="bg-transparent border-none p-0 shadow-none">
              <div className="contact-form-wrapper">
                <form onSubmit={handleSubmit} className="flex flex-col">
                  <div className="flex flex-col sm:flex-row gap-[30px] mb-0">
                    <div className="mb-[45px] relative flex-1">
                      <input 
                        type="text" 
                        name="name" 
                        placeholder="Name" 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white border-b-2 border-black border-t-0 border-x-0 rounded-none py-2.5 px-0 font-body text-lg text-[#333333] outline-none box-border transition-colors duration-300 focus:border-b-black placeholder:text-[#777777] placeholder:text-lg" 
                        required 
                      />
                    </div>
                    <div className="mb-[45px] relative flex-1">
                      <input 
                        type="email" 
                        name="email" 
                        placeholder="Email" 
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white border-b-2 border-black border-t-0 border-x-0 rounded-none py-2.5 px-0 font-body text-lg text-[#333333] outline-none box-border transition-colors duration-300 focus:border-b-black placeholder:text-[#777777] placeholder:text-lg" 
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="mb-[45px] relative">
                    <input 
                      type="text" 
                      name="subject" 
                      placeholder="Subject" 
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white border-b-2 border-black border-t-0 border-x-0 rounded-none py-2.5 px-0 font-body text-lg text-[#333333] outline-none box-border transition-colors duration-300 focus:border-b-black placeholder:text-[#777777] placeholder:text-lg" 
                    />
                  </div>
                  
                  <div className="mb-[45px] relative">
                    <textarea 
                      name="message" 
                      placeholder="Message" 
                      rows="4" 
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white border-2 border-black rounded-none p-3 font-body text-lg text-[#333333] outline-none resize-y min-h-[180px] box-border transition-colors duration-300 focus:border-black placeholder:text-[#777777] placeholder:text-lg" 
                      required
                    ></textarea>
                  </div>

                  <div className="mt-2.5">
                    <div className="rpw-wave-btn-holder">
                      <button type="submit" className="promo-btn">
                        <span className="promo-btn-text">Submit</span>
                        <span className="promo-btn-masked">
                          <span className="promo-btn-text">Submit</span>
                        </span>
                      </button>
                    </div>
                  </div>

                  {submitted && (
                    <div className="mt-5 p-3.5 bg-[#e6f7ed] border border-[#b7ebc6] rounded text-[#1b9640] font-body text-sm text-center">
                      Thank you for contacting us! Your message has been sent successfully.
                    </div>
                  )}
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
