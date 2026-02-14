import { useState, useEffect } from "react";
import "./App.css";
import backgroundImage from "./assets/image.png";
import bg2 from "./assets/image copy.png";
import bg3 from "./assets/image copy 2.png";
import bg4 from "./assets/image copy 3.png";
import bg5 from "./assets/image copy 4.png";
import bg6 from "./assets/image copy 5.png";
import bg7 from "./assets/image copy 6.png";
import bg8 from "./assets/image copy 7.png";
import bg9 from "./assets/image copy 8.png";
import bg10 from "./assets/image copy 9.png";
import bg11 from "./assets/image copy 10.png";
import bg12 from "./assets/image copy 11.png";
import bg13 from "./assets/image copy 12.png";
import bg14 from "./assets/image copy 13.png";
import photo1 from "./assets/picture1.jpeg";
import photo2 from "./assets/picture2.jpeg";
import photo3 from "./assets/picture3.jpeg";
import photo4 from "./assets/PHOTO-2026-02-14-12-19-39.jpg";
import photo5 from "./assets/PHOTO-2026-02-14-12-29-23.jpg";


function App() {
  const [step, setStep] = useState(0);
  const [noButtonText, setNoButtonText] = useState("No");
  const [noButtonStyle, setNoButtonStyle] = useState({});
  const [hearts, setHearts] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [ambientElements, setAmbientElements] = useState([]);
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const [yesButtonShake, setYesButtonShake] = useState(false);
  const [backgroundIndex, setBackgroundIndex] = useState(0);

  const backgroundImages = [
    backgroundImage, bg2, bg3, bg4, bg5, bg6, bg7,
    bg8, bg9, bg10, bg11, bg12, bg13, bg14
  ];


  const ourPhotos = [
    photo1,
    photo2,
    photo3,
    photo4,
    photo5,
  ];

  const noButtonTexts = [
    "No",
    "Are you sure?",
    "What if I asked really nicely?",
    "What about nutties?",
    "What about a.....",
    "Please pookie 🥺",
    "But ;(",
    "I'm going to die...",
    "Yup I'm dead 💀",
    "Please baby 💕",
    ";(((((((",
  ];

  const createHeart = () => {
    const newHeart = {
      id: Date.now() + Math.random(),
      left: Math.random() * 100,
      animationDuration: Math.random() * 3 + 2,
    };

    setHearts((prev) => [...prev, newHeart]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((heart) => heart.id !== newHeart.id));
    }, 5000);
  };

  const handleNoClick = () => {
    const currentTextIndex = noButtonTexts.findIndex(
      (text) => text === noButtonText,
    );
    const nextTextIndex = (currentTextIndex + 1) % noButtonTexts.length;

    setNoButtonText(noButtonTexts[nextTextIndex]);

    // Grow the YES button each time NO is clicked
    setYesButtonScale((prev) => Math.min(prev + 0.15, 2.5));

    // Shake the YES button
    setYesButtonShake(true);
    setTimeout(() => setYesButtonShake(false), 500);

    // Cycle background image
    setBackgroundIndex((prev) => (prev + 1) % backgroundImages.length);

    createHeart();
  };

  const handleYesClick = () => {
    setStep(1);
    for (let i = 0; i < 15; i++) {
      setTimeout(() => createHeart(), i * 100);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % ourPhotos.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Create ambient floating elements
  useEffect(() => {
    const createAmbientElement = () => {
      const emojis = ['✨', '💖', '💕', '⭐', '🌸', '💫', '🎀'];
      const newElement = {
        id: Date.now() + Math.random(),
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        animationDuration: Math.random() * 4 + 3,
        delay: Math.random() * 2,
      };

      setAmbientElements((prev) => [...prev, newElement]);

      setTimeout(() => {
        setAmbientElements((prev) => prev.filter((el) => el.id !== newElement.id));
      }, 8000);
    };

    // Create initial elements
    for (let i = 0; i < 5; i++) {
      setTimeout(() => createAmbientElement(), i * 500);
    }

    // Continue creating elements
    const interval = setInterval(createAmbientElement, 2000);

    return () => clearInterval(interval);
  }, []);

  // ================= STEP 0 =================

  if (step === 0) {
    return (
      <div
        className="valentine-container"
        style={{
          backgroundImage: `url(${backgroundImages[backgroundIndex]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="overlay"></div>

        {/* Ambient decorative elements */}
        <div className="ambient-elements">
          {ambientElements.map((el) => (
            <div
              key={el.id}
              className="ambient-element"
              style={{
                left: `${el.left}%`,
                animationDuration: `${el.animationDuration}s`,
                animationDelay: `${el.delay}s`,
              }}
            >
              {el.emoji}
            </div>
          ))}
        </div>

        <div className="hearts-background">
          {hearts.map((heart) => (
            <div
              key={heart.id}
              className="floating-heart"
              style={{
                left: `${heart.left}%`,
                animationDuration: `${heart.animationDuration}s`,
              }}
            >
              💖
            </div>
          ))}
        </div>

        <div className="main-content">
          <div className="question-card">
            <div className="cute-character">🥺</div>
            <h1 className="main-question">Will you be my Valentine? 💕</h1>

            <div className="buttons-container">
              <button
                className={`yes-button ${yesButtonShake ? 'shake' : ''}`}
                onClick={handleYesClick}
                style={{
                  transform: `scale(${yesButtonScale})`,
                  transition: 'transform 0.4s ease',
                }}
              >
                YES! 💕
              </button>

              <button
                className="no-button"
                onClick={handleNoClick}
                style={{
                  marginTop: `${(yesButtonScale - 1) * 40}px`,
                }}
              >
                {noButtonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= STEP 1 =================

  return (
    <div
      className="celebration-container"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="overlay"></div>

      <div className="hearts-background">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="floating-heart"
            style={{
              left: `${heart.left}%`,
              animationDuration: `${heart.animationDuration}s`,
            }}
          >
            💖
          </div>
        ))}
      </div>

      <div className="celebration-content">
        <h1>wuhuuuu💕</h1>
        <p>I knew you'd say yes! You make my heart so happy 💖</p>

        <div className="gif-container">
          <img
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
            alt="Cute celebration"
            className="celebration-gif"
          />
        </div>

        <button
          className="restart-button"
          onClick={() => {
            setStep(0);
            setNoButtonText("No");
            setNoButtonStyle({});
            setYesButtonScale(1);
            setBackgroundIndex(0);
          }}
        >
          Ask me again 💕
        </button>
      </div>
    </div>
  );
}

export default App;
