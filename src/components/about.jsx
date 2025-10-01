// src/components/Hero.jsx
import React from "react";
import profile from "../profile";

export default function Hero() {
  return (
   <section class="section__container about__container" id="about">
        
        <div class="about__content">
            <h2 class="section__header">Bit About Me</h2>
            <p class="section__description">
                I’m a dedicated software engineer with 1.5 years of experience, specializing in the healthcare domain. My journey in software development started with a passion for coding and problem-solving, and it has grown into a career focused on building solutions that enhance healthcare systems. With experience working on hospital and healthcare-related projects, I combine technical expertise with a user-centered approach, aiming to create software that improves both functionality and user experience. I am committed to staying up-to-date with the latest industry trends and delivering solutions that not only meet but exceed expectations in the healthcare sector.
            </p>
            <div class="about__btn">
                <a href="./assets/Naman_New_Resume.pdf" download="Naman_New_Resume.pdf">
                    <button class="btn">Download CV</button>
                </a>
            </div>
        </div>
        <div class="about__image">
            <img src="assets/bg.png" alt="bg" class="about__bg-1" />
            <img src="assets/bg.png" alt="bg" class="about__bg-2" />
            <img src="assets/intro.jpg" alt="about" class="about__img" />
        </div>
    </section>
  );
}
