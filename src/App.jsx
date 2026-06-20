import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import PromoSection from './components/PromoSection';
import AboutUs from './components/AboutUs';
import Clients from './components/Clients';
import ContactUs from './components/ContactUs';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const titles = {
      home: 'Home – Royal Print',
      about: 'About Us – Royal Print',
      clients: 'Clients – Royal Print',
      portfolio: 'Portfolio – Royal Print',
      contact: 'Contact Us – Royal Print',
    };
    document.title = titles[currentPage] || 'Royal Print';
  }, [currentPage]);

  const [status, setStatus] = useState('checking'); // checking | connected | disconnected
  const [serverInfo, setServerInfo] = useState({ version: '', uptime: '' });
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch API status and check connection
  const checkStatus = async () => {
    try {
      const response = await fetch('/api/status');
      if (response.ok) {
        const data = await response.json();
        setStatus('connected');
        setServerInfo({
          version: data.version || '1.0.0',
          uptime: formatUptime(data.uptime) || 'N/A'
        });
      } else {
        setStatus('disconnected');
      }
    } catch (error) {
      setStatus('disconnected');
    }
  };

  // Fetch todos list
  const fetchTodos = async () => {
    try {
      const response = await fetch('/api/todos');
      if (response.ok) {
        const data = await response.json();
        setTodos(data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  // Handle adding new todo item
  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newTodo.trim() })
      });

      if (response.ok) {
        const addedTodo = await response.json();
        setTodos((prev) => [addedTodo, ...prev]);
        setNewTodo('');
      }
    } catch (error) {
      console.error('Error creating item:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle deleting a todo item
  const handleDeleteTodo = async (id) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setTodos((prev) => prev.filter(t => t.id !== id));
      }
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  // Initial load
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/about-us/') {
      setCurrentPage('about');
    } else if (path === '/clients/') {
      setCurrentPage('clients');
    } else if (path === '/portfolio/') {
      setCurrentPage('portfolio');
    } else if (path === '/contact-us/') {
      setCurrentPage('contact');
    } else {
      setCurrentPage('home');
    }
    checkStatus();
    fetchTodos();

    // Poll server status every 10 seconds
    const interval = setInterval(checkStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  // Quick helper to format uptime
  const formatUptime = (seconds) => {
    if (!seconds) return '';
    const sec = parseInt(seconds, 10);
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerEl = document.querySelector('.rpw-header');
      const offset = headerEl ? headerEl.offsetHeight : 120;
      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Navigation Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Landing Page Content */}
      <main>
        
        {currentPage === 'home' && (
          <>
            {/* 1. Hero Slideshow Banner */}
            <Hero />

            {/* 2. Intro Promo Section with Wavy Yellow Background */}
            <PromoSection />

        {/* 3. Newsletter Section - Dark Navy Full Width */}
        <section id="newsletter-cta" className="newsletter-section-dark">
          <div className="newsletter-dark-container">
            <h3 className="newsletter-dark-title">
              <span className="newsletter-dark-line">Stay connected with us for</span>
              <span className="newsletter-dark-line">the latest updates</span>
            </h3>
            <form onSubmit={(e) => e.preventDefault()} className="newsletter-dark-form">
              <div className="newsletter-dark-form-wrap">
                <input type="email" placeholder="Get weekly newsletters" className="newsletter-dark-input" required />
                <button type="submit" className="newsletter-dark-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="18" height="18" fill="currentColor">
                    <path d="M498.1 5.6c10.1 7 15.4 19.1 13.5 31.2l-64 416c-1.5 9.7-7.4 18.2-16 23s-18.9 5.4-28 1.6L284 427.7l-68.5 74.1c-8.9 9.7-22.9 12.9-35.2 8.1S160 493.2 160 480V396.4c0-4 1.5-7.8 4.2-10.7L418.3 128,143.7 348.8l-102-45.3c-11.6-5.2-19.1-16.6-19.6-29.3s5.8-24.1 16.5-31l448-288c10.3-6.6 23.9-6.3 33.9 1.6z"/>
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </section>
        {/* 4. Parallax Contact Section */}
        <section 
          id="parallax-cta" 
          className="parallax-banner rpw-parallax-contact-section" 
          style={{ backgroundImage: "url('/images/h1-parallax-img-1.jpg')" }}
        >
          <div className="parallax-container rpw-parallax-grid-container">
            {/* Left Column: Text & Logo */}
            <div className="rpw-parallax-col-left">
              <h2 className="rpw-parallax-title">Make the perfect <br /> design with us</h2>
              <p className="rpw-parallax-desc">We help all businesses with unique ideas to make meaningful Designs.</p>
              <div className="rpw-parallax-logo-wrap">
                <img 
                  src="/images/ROYAL-PRINT-WORLD-LOGO-02-768x315.png" 
                  alt="Royal Print World Logo" 
                  className="rpw-parallax-logo-img" 
                />
              </div>
            </div>

            {/* Right Column: Contact Form Box */}
            <div className="rpw-parallax-col-right">
              <div className="rpw-contact-form-box">
                <form className="rpw-contact-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="rpw-form-row-2col">
                    <div className="rpw-form-group">
                      <input type="text" placeholder="Name" className="rpw-contact-input" required />
                    </div>
                    <div className="rpw-form-group">
                      <input type="email" placeholder="Email" className="rpw-contact-input" required />
                    </div>
                  </div>
                  <div className="rpw-form-group">
                    <input type="text" placeholder="Subject" className="rpw-contact-input rpw-input-full" />
                  </div>
                  <div className="rpw-form-group">
                    <textarea placeholder="Message" className="rpw-contact-textarea" rows="4" required></textarea>
                  </div>
                  <div className="rpw-wave-btn-holder">
                    <button type="submit" className="promo-btn">
                      <span className="promo-btn-text">Submit</span>
                      <span className="promo-btn-masked">
                        <span className="promo-btn-text">Submit</span>
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Portfolio Flipping Grid - 3-col on white */}
        <Portfolio />
          </>
        )}

        {currentPage === 'about' && <AboutUs />}

        {currentPage === 'clients' && <Clients />}

        {currentPage === 'portfolio' && <Portfolio isPage={true} />}

        {currentPage === 'contact' && <ContactUs />}

      </main>

      {/* Footer Details */}
      <Footer currentPage={currentPage} setCurrentPage={setCurrentPage} />


    </>
  );
}

export default App;
