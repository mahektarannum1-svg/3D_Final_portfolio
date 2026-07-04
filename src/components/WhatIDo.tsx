import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      {/* ── Title row (left-aligned, on top) ── */}
      <div className="what-title-row">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>

      {/* ── Bottom row: image left, cards right ── */}
      <div className="what-bottom-row">
        {/* Arms-folded image on the left */}
        <div className="what-image-col">
          <img
            src="/images/mahek_arms.jpg"
            alt="Mahek Tarannum"
            className="what-profile-img"
          />
        </div>

        {/* Skill cards on the right */}
        <div className="what-cards-col">
          <div className="what-box-in">
            <div className="what-border2">
              <svg width="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="7,7"
                />
                <line
                  x1="100%"
                  y1="0"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="7,7"
                />
              </svg>
            </div>
            <div
              className="what-content what-noTouch"
              ref={(el) => setRef(el, 0)}
            >
              <div className="what-border1">
                <svg height="100%">
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="0"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="100%"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                </svg>
              </div>
              <div className="what-corner"></div>

              <div className="what-content-in">
                <h3>BACKEND ARCHITECTURE</h3>
                <h4>Scalable Enterprise Solutions in Java</h4>
                <p>
                  Specializing in building robust and secure backend structures using Spring Boot and relational database design.
                </p>
                <h5>Skillset &amp; tools</h5>
                <div className="what-content-flex">
                  <div className="what-tags">Java</div>
                  <div className="what-tags">Spring Boot</div>
                  <div className="what-tags">Spring Framework</div>
                  <div className="what-tags">Hibernate ORM</div>
                  <div className="what-tags">MySQL</div>
                  <div className="what-tags">REST APIs</div>
                </div>
                <div className="what-arrow"></div>
              </div>
            </div>
            <div
              className="what-content what-noTouch"
              ref={(el) => setRef(el, 1)}
            >
              <div className="what-border1">
                <svg height="100%">
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="100%"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                </svg>
              </div>
              <div className="what-corner"></div>
              <div className="what-content-in">
                <h3>PROBLEM SOLVING</h3>
                <h4>Full-Stack Integration &amp; Automation</h4>
                <p>
                  Creating clean, responsive UI layouts and automating micro-controllers. Bridging hardware and software logic cleanly.
                </p>
                <h5>Skillset &amp; tools</h5>
                <div className="what-content-flex">
                  <div className="what-tags">JavaScript</div>
                  <div className="what-tags">HTML5 &amp; CSS3</div>
                  <div className="what-tags">Python</div>
                  <div className="what-tags">C Language</div>
                  <div className="what-tags">Git &amp; GitHub</div>
                  <div className="what-tags">Arduino IoT</div>
                </div>
                <div className="what-arrow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
