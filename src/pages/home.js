import React, { useState, useEffect } from "react";
import "../style/home.css";
import { Link } from "react-router-dom";


import img1 from "../assets/pg1.png";
import img2 from "../assets/pg2.png";
import img4 from "../assets/pg4.png";
import img5 from "../assets/pg5.png";
import img6 from "../assets/pg6.png";
import img7 from "../assets/pg7.png";

const images = [img1, img2, img4, img5, img6, img7];

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <div className="home-section">
       
        <div className="home-image">
          <img src={images[currentIndex]} alt={`Home ${currentIndex + 1}`} />
        </div>

       
        <div className="home-text">
          <h1>Welcome to Our Restaurant</h1>
          <p>
           Crave it. Love it. Eat it. Fresh, delicious meals that make every moment tastier!
          </p>
          <div className="home-buttons">
            <Link to="/menu" className="btn">View Menu</Link>
            <Link to="/cart" className="btn btn-secondary">Order Now</Link></div>
        </div>
      </div>
    </div>
  );
}

export default Home;
