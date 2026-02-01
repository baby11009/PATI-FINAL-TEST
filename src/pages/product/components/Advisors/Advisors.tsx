import "@styles/advisors.css";
import SrcSetImage from "@/components/image/SrcSetImage";
import { Close, SpecialPlus } from "@/assets/svgs";
import { useState } from "react";
import Modal from "@/components/modal/Modal";
import { useModal } from "@/hooks/useModal";

type AdvisorData = {
  avatar: string;
  largeAvatar: string;
  name: string;
  jobTitle: string;
  descriptions: string[];
};

const advisorList: AdvisorData[] = [
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004731.png?v=1727767462",
    largeAvatar:
      "https://im8health.com/cdn/shop/files/Frame_1000004726.png?v=1727766672",
    name: "Prof. Suzanne Devkota",
    jobTitle: "Director of Cedars-Sinai Human Microbiome Research Institute",
    descriptions: [
      "Prof. Suzanne Devkota is a leading expert in microbiome research and its impact on human health, with over 15 years of experience in the field.",
      "She is an Associate Professor at Cedars-Sinai Medical Center and the Director of the Microbiome Research Institute.",
      "Prof. Devkota’s groundbreaking work focuses on understanding the role of the gut microbiome in chronic diseases, including inflammatory bowel disease, obesity, and diabetes.",
      "She has published extensively in top scientific journals and is a sought-after speaker at international conferences.",
      "Prof. Devkota’s research emphasizes the critical connection between the microbiome and overall health, highlighting the potential for microbiome-based therapies.",
      "Her insights into how diet and lifestyle influence the gut microbiome align closely with IM8's mission to advance health through innovative diagnostics and personalized medicine.",
      "Prof. Devkota’s expertise in microbiome science will be invaluable in helping IM8 develop cutting-edge solutions to improve health outcomes and foster preventative care.",
    ],
  },
];

// Director of Cedars-Sinai Human Microbiome Research Institute

const AdvisorCard = ({
  data,
  onClick,
}: {
  data: AdvisorData;
  onClick: () => void;
}) => {
  return (
    <div className="advisor-card" onClick={onClick}>
      <div className="advisor-card-left relative">
        <div className="advisor-card-image-container">
          <SrcSetImage src={data.avatar} srcSet={[750, 900]} />
        </div>

        <div className="advisor-card-icon-container mobile-only">
          <SpecialPlus />
        </div>
      </div>
      <div className="advisor-card-right relative">
        <div className="advisor-card-name">{data.name}</div>
        <div className="advisor-card-info">
          <p>{data.jobTitle}</p>
        </div>
        <div className="advisor-card-icon-container desktop-only">
          <SpecialPlus />
        </div>
      </div>
    </div>
  );
};

const AdvisorPopup = ({
  data,
  onClose,
}: {
  data: AdvisorData;
  onClose: () => void;
}) => {
  useModal(true);

  return (
    <Modal>
      <div className="advisor-popup-bg" onClick={onClose}>
        <div
          className="advisor-popup-container"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="advisor-popup-content-container">
            <div className="advisor-popup-close" onClick={onClose}>
              <Close />
            </div>
            <div className="advisor-popup-image">
              <SrcSetImage
                src={data.largeAvatar}
                srcSet={[750, 900, 1080, 1296, 1512, 1728, 1944, 2048]}
              />
            </div>
            <div className="advisor-popup-detail">
              <div className="advisor-popup-detail-scroll-box red-scroll-box">
                <div className="pr-2 5">
                  <div className="">
                    <div className="advisor-popup-detail-title">
                      <h3>{data.name}</h3>
                    </div>
                    <div className="advisor-popup-detail-role">
                      <p>{data.jobTitle}</p>
                    </div>
                  </div>
                  <div className="advisor-popup-descriptions">
                    {data.descriptions.map((desc, id) => (
                      <p key={id}>{desc}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <a href="#" className="button w-full">
              Learn more
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
};

const Advisors = () => {
  const [activeAdvisorId, setActiveAdvisorId] = useState<number | undefined>(
    undefined,
  );

  return (
    <div className="maindetail bg-white relative">
      {typeof activeAdvisorId !== "undefined" && (
        <AdvisorPopup
          data={advisorList[activeAdvisorId]}
          onClose={() => setActiveAdvisorId(undefined)}
        />
      )}
      <div className="mainstatic">
        <div className="innerstatic-imageVideo desktop-only">
          <SrcSetImage
            src="//im8health.com/cdn/shop/files/scientists-min.jpg?v=1727597898"
            srcSet={[750, 900, 1080, 1296, 1512, 1728, 1944, 2048]}
          />
        </div>
        <div className="innerstatic-imageVideo mobile-only">
          <SrcSetImage
            src="https://im8health.com/cdn/shop/files/science-min.jpg?v=1727597901"
            srcSet={[750, 900]}
          />
        </div>
      </div>
      <div className="page-width">
        <div className="relative">
          <div className="advisors-header-info">
            <h3>Driven by Science</h3>
          </div>
          <div className="common-title text-center">
            <h2>Meet The Brilliant Minds Behind IM8</h2>
          </div>
          <div className="advisors-header-detail">
            <p>
              An unparalled collaboration between academia, medicine, and space
              science.
            </p>
          </div>
        </div>

        <div className="advisors-grid relative">
          {advisorList.map((advisor, id) => (
            <AdvisorCard
              key={id}
              data={advisor}
              onClick={() => setActiveAdvisorId(id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default Advisors;
