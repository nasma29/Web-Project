import React from "react";
import "../style/aboutus.css";
import aboutImage from "../assets/aboutImage.png";

function About() {
  return (
    <>
      <section className="about-us">
        <div className="about-text">
          <h1>Our Story</h1>
          <p>
            It all started with a simple idea: people love good food, but life is busy.
            We wanted to create a place where delicious meals meet convenience.
          </p>
          <p>
            From browsing our menu to placing an order, every step is made easy and enjoyable.
            Our goal is simple — bring happiness to every meal and make every customer 
            feel at home, whether they dine in or order online.
          </p>
        </div>

        <div className="about-image">
          <img src={aboutImage} alt="About our restaurant" />
        </div>
      </section>
    </>
  );
}

export default About;
