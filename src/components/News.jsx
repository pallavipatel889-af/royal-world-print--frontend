import React from 'react';

const newsData = [
  {
    image: '/images/blog-single-img-1.jpg',
    date: 'May 27, 2020',
    categories: 'Billboard, Color, Print',
    title: 'Print is really not dead',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam...'
  },
  {
    image: '/images/blog-single-img-4-e1657373339492.jpg',
    date: 'May 28, 2020',
    categories: 'Book, Magazine, Print',
    title: 'More ways to showcase',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam...'
  },
  {
    image: '/images/blog-single-img-5-e1657373373241.jpg',
    date: 'May 28, 2020',
    categories: 'Color, Digital, Print',
    title: 'The CMYK color models',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam...'
  }
];

const News = () => {
  return (
    <section id="news" className="news-section-wrap">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title" style={{ color: '#232937' }}>Latest <span style={{ color: '#232937' }}>news</span></h2>
          <p className="section-desc" style={{ color: '#888', marginTop: '8px' }}>
            Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore id
          </p>
        </div>

        <div className="news-grid">
          {newsData.map((post, idx) => (
            <article key={idx} className="news-card">
              <div className="news-img-wrapper">
                <img src={post.image} alt={post.title} className="news-img" />
                <span className="news-date-badge">{post.date}</span>
              </div>
              <div className="news-body">
                <span className="news-category">{post.categories}</span>
                <h3 className="news-card-title">{post.title}</h3>
                <p className="news-excerpt">{post.excerpt}</p>
                <a href="#news" onClick={(e) => e.preventDefault()} className="news-readmore">
                  Read More
                  <span className="news-readmore-arrow">
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
