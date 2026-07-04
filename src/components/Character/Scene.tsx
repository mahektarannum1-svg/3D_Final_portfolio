import { useEffect, useRef } from "react";
import { setCharTimeline, setAllTimeline } from "../utils/GsapScroll";
import { useLoading } from "../../context/LoadingProvider";
import "./styles/Character.css";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    // Simulate fast loading progress since no heavy 3D model needs to load
    let percent = 0;
    const interval = setInterval(() => {
      percent += Math.floor(Math.random() * 15) + 8;
      if (percent >= 100) {
        percent = 100;
        setLoading(100);
        clearInterval(interval);
      } else {
        setLoading(percent);
      }
    }, 80);

    // Initialize GSAP scroll animations for the DOM profile image
    setTimeout(() => {
      setCharTimeline();
      setAllTimeline();
    }, 3500); // slight delay so smoother has time to init

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="character-container">
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim"></div>
        <div className="profile-image-wrapper">
          <img
            src="/images/mahek.jpg"
            alt="Mahek Tarannum"
            className="profile-image-pic"
          />
        </div>
      </div>
    </div>
  );
};

export default Scene;
