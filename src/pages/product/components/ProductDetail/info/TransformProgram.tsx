import { ChevronRight } from "@/assets/svgs";

type Expert = {
  avatar: string;
  name: string;
  title: string;
};

const mockExperts: Expert[] = [
  {
    avatar:
      "https://im8health.com/cdn/shop/files/sab_Dawn_grid.jpg?v=1747304298&width=300",
    name: "Dr. Dawn Mussallem",
    title: "Cancer Survivor & Physician at Mayo Clinic",
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Rectangle_3_68b5f4fc-fe48-466d-9d97-487fbdea1942.png?v=1764066245&width=300",
    name: "Bobby Rich",
    title: "Trainer to David Beckham and World-class Athletes",
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Rectangle_4_9e90556f-68ae-405e-a707-89eff3d64066.png?v=1764066309&width=300",
    name: "Dr. Suzanne Devkota",
    title: "Gut Health Expert & Prof at Cedars Sinai",
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Rectangle_5.png?v=1764066392&width=300",
    name: "Tavi Castro",
    title: "Breathwork Expert & Free-Diving World Record Holder",
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Rectangle_7.png?v=1764066430&width=300",
    name: "Dr. Amy Shah",
    title:
      'Double-Board Certified Physician and Host of "Save Yourself" Podcast',
  },
  {
    avatar:
      "https://im8health.com/cdn/shop/files/Rectangle_6.png?v=1764066459&width=300",
    name: "Dr. Ara Suppiah",
    title: "Performance & Longevity Physician at LIV Golf",
  },
];

const ExpertCard = ({ data }: { data: Expert }) => {
  return (
    <a href="#" className="tp-expert">
      <img
        src={data.avatar}
        alt={data.name}
        className="tp-expert-image"
        loading="lazy"
      />
      <p className="tp-expert-name">Dr. Ara Suppiah</p>
      <p className="tp-expert-title">
        Performance &amp; Longevity Physician at LIV Golf
      </p>
    </a>
  );
};

const TransformProgram = () => {
  return (
    <div className="transformation-program-block">
      <div className="tp-header">
        <div className="tp-pill">
          <span className="tp-pill-emoji">🎓</span>
          <span>90-DAY MEMBERS ONLY</span>
        </div>
        <h3 className="tp-title">90-Day IM8 Transformation Program</h3>
        <p className="tp-subtitle">
          Exclusive access to quarterly masterclasses with our world-class
          Medical and Performance Experts
        </p>
      </div>
      <div className="tp-experts">
        {mockExperts.map((expert, id) => (
          <ExpertCard key={id} data={expert} />
        ))}
      </div>
      <div className="tp-footer">
        Get personalized guidance, exclusive content, and direct access to
        leading experts in health optimization, performance, and longevity.
      </div>
      <a href="#learnmore" className="tp-learn-more-btn">
        <span>Learn More About the Program</span>
        <ChevronRight />
      </a>
    </div>
  );
};
export default TransformProgram;
