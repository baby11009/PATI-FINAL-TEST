import { ChevronDown } from "@/assets/svgs";
import { useState } from "react";

const CardFooter = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="cpr-footer">
      <div className="flex-1">
        <button
          className={`cpr-expand-trigger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          Why These Results Matter?
          <ChevronDown />
        </button>
        <div className={`cpr-expand-content ${isOpen ? "open" : ""}`}>
          <p className="cpr-expand-text">
            Unlike most supplements with unverified claims, IM8 is backed by a
            12-week randomized controlled clinical trial. Every ingredient is
            NSF Certified for Sport, verifying exact dosages and testing for
            280+ banned substances - the same certification trusted by
            world-class athletes like Aryna Sabalenka, World No. 1 tennis
            player.
          </p>
        </div>
      </div>
      <div className="cpr-logos">
        <img
          src="//im8health.com/cdn/shop/files/Vector_38d1c63f-d300-48b5-b6e6-084b0cf0086d.png?v=1764063546&amp;width=100"
          alt="Certification logo"
          width="50"
          height="50"
          loading="lazy"
        />
        <img
          src="//im8health.com/cdn/shop/files/NSF_CONTENTS_CERTIFIED_White_Vert_2.png?v=1764063546&amp;width=100"
          alt="Certification logo"
          width="50"
          height="50"
          loading="lazy"
        />
        <img
          src="//im8health.com/cdn/shop/files/b9a15702-8e60-441d-b1fd-ce12f6742dcb_svg.png?v=1764063545&amp;width=100"
          alt="Certification logo"
          width="50"
          height="50"
          loading="lazy"
        />
      </div>
    </div>
  );
};

const ProvenResultsCard = () => {
  return (
    <div className="clinically-proven-results">
      <div className="cpr-header">
        <h3 className="cpr-title">Clinically Proven Results</h3>
        <span className="cpr-badge">90-DAY CLINICAL STUDY</span>
      </div>
      <div className="cpr-benefits">
        <div className="cpr-benefit">
          <div className="cpr-benefit-icon-row">
            <span className="cpr-benefit-emoji">⚡</span>
            <span className="cpr-benefit-percent">95%</span>
          </div>
          <span className="cpr-benefit-label">More energy</span>
        </div>
        <div className="cpr-benefit">
          <div className="cpr-benefit-icon-row">
            <span className="cpr-benefit-emoji">🦠</span>
            <span className="cpr-benefit-percent">85%</span>
          </div>
          <span className="cpr-benefit-label">Better gut health</span>
        </div>
        <div className="cpr-benefit">
          <div className="cpr-benefit-icon-row">
            <span className="cpr-benefit-emoji">😴</span>
            <span className="cpr-benefit-percent">80%</span>
          </div>
          <span className="cpr-benefit-label">Better sleep quality</span>
        </div>
        <div className="cpr-benefit">
          <div className="cpr-benefit-icon-row">
            <span className="cpr-benefit-emoji">🧠</span>
            <span className="cpr-benefit-percent">70%</span>
          </div>
          <span className="cpr-benefit-label">Sharper focus</span>
        </div>
      </div>
      <p className="cpr-disclaimer">
        *Based on 12-week randomized controlled trial by San Francisco Research
        Institute
      </p>
      <CardFooter />
    </div>
  );
};
export default ProvenResultsCard;
