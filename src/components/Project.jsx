import React from 'react';
// import profile from '../profile'; // Remove if unused

export default function Projects() {
  return (
    <section className="section__container portfolio__container" id="projects">
      <h2 className="section__header">My Projects</h2>
      <p className="section__description">
        Explore a showcase of my diverse projects, demonstrating my skills in Software development, design, and beyond. Each project reflects my passion for creating impactful and innovative digital experiences.
      </p>

      <div className="portfolio__grid">
        <div className="service__card">
          <span><i className="ri-file-line"></i></span>
          <h4>Job Portal Application</h4>
          <p>
            The Job Portal Application is a dynamic web platform designed to connect job seekers with employers. It leverages modern technologies to create a seamless, efficient, and user-friendly environment for candidates and employers to interact.
          </p>
          <h5><u>Technologies Used</u></h5>
          <p>HTML, CSS, JavaScript, MongoDB, Java, Bootstrap</p>
        </div>

        <div className="service__card">
          <span><i className="ri-file-line"></i></span>
          <h4>E-commerce Website</h4>
          <p>
            A sleek and responsive e-commerce website designed for browsing and secure shopping. With real-time updates, intuitive navigation, and a smooth checkout, it provides a fast, engaging, and seamless store experience.
          </p>
          <h5><u>Technologies Used</u></h5>
          <p>HTML, CSS, JavaScript, Angular, Angular Material, JSON</p>
        </div>

        <div className="service__card">
          <span><i className="ri-file-line"></i></span>
          <h4>Movie Database App</h4>
          <p>
            The Movie Database App is a dynamic platform built to help users discover and explore movies. It uses modern technologies to create an efficient, seamless, and engaging experience for users to browse.
          </p>
          <h5><u>Technologies Used</u></h5>
          <p>HTML, CSS, JavaScript, React, Java, Bootstrap</p>
        </div>
      </div>

      <div className="portfolio__banner">
        <div className="portfolio__banner__card">
          <span><i className="ri-discuss-line"></i></span>
          <h4>Skills & Learning</h4>
        </div>
        <div className="portfolio__banner__card">
          <span><i className="ri-discuss-line"></i></span>
          <h4>Client-Focused Delivery</h4>
        </div>
        <div className="portfolio__banner__card">
          <span><i className="ri-discuss-line"></i></span>
          <h4>Strong Work Ethic</h4>
        </div>
      </div>
    </section>
  );
}
