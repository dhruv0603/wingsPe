// ImageSlider.jsx
import React from "react";
import styles from "./Style/ImageSlider.module.css";

const ImageSlider = () => {
  const images = [
    "./one.png",
    "./2.png",
    "./3.jpeg",
    "./4.png",
    "./5.png",
    "./6.png",
    "./7.png",
    "./8.png",
    "./9.png",
    "./10.png",
    "./11.png",
  ];

  return (
    <div className={styles.container}>
      <div className={styles.track}>
        {images.map((src, index) => (
          <div className={styles.slide} key={index}>
            <img src={src} alt={`Slide ${index + 1}`} />
          </div>
        ))}
        {images.map((src, index) => (
          <div className={styles.slide} key={`dup-${index}`}>
            <img src={src} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;