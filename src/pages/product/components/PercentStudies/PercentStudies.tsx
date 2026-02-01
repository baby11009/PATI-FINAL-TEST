import "@styles/percentStudies.css";

import { useState, useEffect } from "react";

import SrcSetImage from "@/components/image/SrcSetImage";

type Study = {
  percent: number;
  info: string;
};

const studies: Study[] = [
  {
    percent: 95,
    info: "Participants felt a noticeable boost in daily energy levels.",
  },
  {
    percent: 85,
    info: "Felt less bloated and had improved digestion.",
  },
  {
    percent: 80,
    info: "Participants reported getting better sleep.",
  },
  {
    percent: 70,
    info: "Participants noticed sharper focus and improved mental clarity.",
  },
];

const StudyCard = ({ data }: { data: Study }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (data.percent <= 0) return;

    setValue(0);

    let timeoutId: ReturnType<typeof setTimeout>;
    let current = 0;
    let isCancelled = false;

    const run = () => {
      if (isCancelled) return;

      setValue(current);

      if (current >= data.percent) return;

      current++;

      const delay = Math.random() * 200 + 200; // 200–400ms

      timeoutId = setTimeout(run, delay);
    };

    run();

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
    };
  }, [data.percent]);

  return (
    <div className="study-item">
      <div className="study-item-title">
        <h2>{value}%</h2>
      </div>
      <div className="study-item-info">
        <p>{data.info}</p>
      </div>
    </div>
  );
};

const Proof = () => {
  return (
    <div className="proof">
      <div>
        <h2>
          Clinically Proven.
          <br /> More Energy. <br /> A Healthier Gut.
          <span className="small-asterisk">*</span>
        </h2>
      </div>
      <div className="certified-banner">
        <div className="certified-banner-left">
          <span className="certified-banner-trophy">🏆</span>
          <div className="certified-banner-text">
            <span className="certified-banner-title">
              NSF CERTIFIED FOR SPORT
            </span>
            <span className="certified-banner-subtitle">
              280+ Substances Tested
            </span>
          </div>
        </div>
        <div className="certified-banner-divider"></div>
        <div className="certified-banner-right">
          <div className="certified-banner-text">
            <span className="certified-banner-trusted">
              Trusted by{" "}
              <span className="certified-banner-name">Aryna Sabalenka</span>
            </span>
            <span className="certified-banner-role">
              World No. 1 Tennis Player
            </span>
          </div>
          <div className="certified-banner-image">
            <img
              src="//im8health.com/cdn/shop/files/media_arynasabalenka_2x_1.png?v=1750822572&amp;width=150"
              alt="Aryna Sabalenka"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="pt-6">
        <div className="info">
          Every ingredient is third-party tested and NSF Certified for Sport,
          ensuring it's free from over 280 banned substances, heavy metals and
          contaminants. Trusted by athletes and sports leagues, including WADA,
          NFL, MLB, NHL, and PGA.
        </div>
      </div>
    </div>
  );
};

const PercentStudies = () => {
  return (
    <div className="percent-studies bg-[#f9f2ed]">
      <div className="page-width">
        <div className="percent-studies-bg">
          <SrcSetImage
            src="//im8health.com/cdn/shop/files/clinical-studies-min.jpg?v=1724176766"
            srcSet={[1296, 1512, 1728, 1944, 2048]}
          />
          <img
            src="//im8health.com/cdn/shop/files/clinical_studies.jpg?v=1724176815"
            alt=""
            width="750"
            height="1480"
            fetchPriority="auto"
            className="mobile-img"
          />
        </div>

        <div className="percent-studies-overlay">
          <div className="mobile-only">
            <Proof />
          </div>
          <div className="percent-studies-overlay-left">
            <div className="main-title">Daily Ultimate Essentials</div>
            <div className="study-list">
              {studies.map((study, id) => (
                <StudyCard key={id} data={study} />
              ))}
            </div>
          </div>
          <div className="percent-studies-overlay-right">
            <div className="desktop-only">
              <Proof />
            </div>
            <div className="pt-3">
              <a href="#" className="button button-inverse-primary block">
                View Third-Party Testing Results
              </a>
            </div>
            <div className="pt-3">
              <a href="#" className="button button-lightcoral block">
                Learn More
              </a>
            </div>
          </div>
        </div>
        <div className="percent-studies-note">
          <div>
            <p>
              *Results Based on a 12-Week Randomized, Controlled, Clinical Trial
              Conducted by the San Francisco Research Institute. Please Click
              Here for{" "}
              <a href="#" target="_blank">
                <span className="underline">FULL</span>
              </a>{" "}
              Details of the National Library of Medicine Trial.&nbsp;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PercentStudies;
