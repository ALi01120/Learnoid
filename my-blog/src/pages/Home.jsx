import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <>
      <section className="hero">
        <h1>Welcome to My Tech Blog</h1>
        <p>Latest insights in Tech, AI, and Coding</p>
      </section>

      <section className="blogs">
        <h2>Latest Posts</h2>
        <div className="blog-list">
          <div className="blog-card">AI Trends 2025</div>
          <div className="blog-card">Top React Tips</div>
          <div className="blog-card">JavaScript for Beginners</div>
        </div>
      </section>

      <section className="about">
        <h2>About This Blog</h2>
        <p>This blog covers tutorials, tools, and tech news to help developers stay ahead.</p>
      </section>
    </>
  );
};

export default Home;
