import React, { useEffect } from "react";
import ScrollReveal from "scrollreveal";

export default function Header() {
  useEffect(() => {
    const sr = ScrollReveal({ distance: "50px", origin: "bottom", duration: 1000 });
    sr.reveal(".header__content h1");
    sr.reveal(".header__content .section__description", { delay: 500 });
    sr.reveal(".header__content .header__btn", { delay: 1000 });
  }, []);

  return (
    <header className="section__container header__container" id="home">
      <div className="header__image">
        <img src="assets/about1.png" alt="header" />
      </div>
      <div className="header__content">
        <h1>I'M Naman<br /> Software<br />Engineer</h1>
        <p className="section__description">
          I'm a passionate software engineer with a creative mindset, specializing in transforming complex
          algorithms and code into intuitive, efficient software solutions...
        </p>
        <div className="header__btn">
          <button className="btn">Hire Me Now</button>
        </div>
      </div>
      
    </header>
  );
}
