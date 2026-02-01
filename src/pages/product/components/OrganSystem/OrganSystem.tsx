import "@styles/organSystem.css";

import {
  Activates,
  Arrow,
  Cardiovascular,
  CircleCheck,
  Digestive,
  Endocrine,
  Immune,
  Integumentary,
  Muscular,
  Nervous,
  Skeletal,
  Slow,
  Urinary,
} from "@/assets/svgs";
import SwitchBlock, { type SwitchOption } from "@/components/block/SwitchBlock";
import { useMemo, useState, type ReactNode } from "react";

type Organ = {
  label: string;
  title: string;
  icon: ReactNode;
  ingredients: string;
  description: string;
};

type OrganSystemData = SwitchOption & {
  organs: Organ[];
};

const organSystems: OrganSystemData[] = [
  {
    id: "essentials",
    name: "Daily Ultimate Essentials",
    badge: "Comprehensive Body Support",
    title: "9 Major Organ Systems",
    subtitle:
      "One serving delivers comprehensive support for your entire body, replacing multiple supplements with a single, powerful formula.",
    organs: [
      {
        label: "Digestive",
        title: "Digestive Support",
        icon: <Digestive />,
        ingredients: "Prebiotics, Probiotics, Postbiotics, Enzymes",
        description:
          "A complete 4-tier digestive support system featuring 10 Billion CFU of probiotics and clinically proven enzymes to optimize nutrient absorption and gut health.",
      },
      {
        label: "Immune",
        title: "Immune Support",
        icon: <Immune />,
        ingredients: "Vit C, D, Zinc, Mushrooms",
        description:
          "Fortifies your body's natural defenses with high-potency Vitamin C (1000% DV), Zinc, and a specialized mushroom complex including Reishi and Chaga.",
      },
      {
        label: "Cardiovascular",
        title: "Cardiovascular Support",
        icon: <Cardiovascular />,
        ingredients: "COQ10, NITRATES, POTASSIUM",
        description:
          "Supports heart health and circulation with natural nitrates from beetroot, CoQ10 for cellular energy, and potassium for healthy blood pressure levels.",
      },
      {
        label: "Muscular",
        title: "Muscular Support",
        icon: <Muscular />,
        ingredients: "Aminos, MSM, Electrolytes",
        description:
          "Accelerates recovery and maintains muscle function with a full spectrum of amino acids, MSM for joint comfort, and essential electrolytes.",
      },
      {
        label: "Skeletal",
        title: "Skeletal Support",
        icon: <Skeletal />,
        ingredients: "Calcium, Vit D, K2, Boron",
        description:
          "Builds and maintains strong bones with bioavailable Calcium, Vitamin D3 from vegan lichen, and Vitamin K2 to direct calcium to where it's needed.",
      },
      {
        label: "Integumentary",
        title: "Skin, Hair & Nail Support",
        icon: <Integumentary />,
        ingredients: "MSM, Vit C, E, Biotin, Silica",
        description:
          "Promotes radiant skin, hair, and nails through collagen-supporting Vitamin C, Biotin, and MSM to combat oxidative stress.",
      },
      {
        label: "Nervous",
        title: "Nervous System Support",
        icon: <Nervous />,
        ingredients: "B-Vitamins, Magnesium, Adaptogens",
        description:
          "Calms the mind and supports cognitive function with a complete B-Complex (including Methylcobalamin) and stress-adapting herbs like Reishi & Ashwagandha.",
      },
      {
        label: "Endocrine",
        title: "Endocrine Support",
        icon: <Endocrine />,
        ingredients: "Adaptogens, Vit D, Chromium",
        description:
          "Balances hormones and metabolism with targeted adaptogens and Chromium to support healthy blood sugar levels already within normal range.",
      },
      {
        label: "Urinary",
        title: "Urinary Support",
        icon: <Urinary />,
        ingredients: "Hydra Electrolytes Complex",
        description:
          "Optimizes fluid balance and kidney function with a precision hydration complex featuring Potassium Citrate and Magnesium Glycinate.",
      },
    ],
  },
  {
    id: "longevity",
    name: "Daily Ultimate Longevity",
    badge: "Advanced Cellular Science",
    title: "Cellular Health Redefined",
    subtitle:
      "A breakthrough formula targeting the 12 hallmarks of aging to help you live better, longer.",
    organs: [
      {
        label: "Activates Cellular Cleansing",
        title: "Cellular Cleansing Support",
        icon: <Activates />,
        ingredients: "AUTOPHAGY ACTIVATION",
        description:
          "Activates the body's natural cellular cleanup process (autophagy) to remove damaged components and improve cellular efficiency.",
      },
      {
        label: "Promotes Cellular Renewal",
        title: "Cellular Renewal Support",
        icon: <Activates />,
        ingredients: "Regeneration Support",
        description:
          "Promotes the regeneration of healthy cells and tissues, supporting the body's ability to repair and maintain itself over time.",
      },
      {
        label: "Slows Cellular Aging",
        title: "Cellular Aging Support",
        icon: <Slow />,
        ingredients: "Telomere Support",
        description:
          "Targets the biological mechanisms of aging to help slow down cellular degradation and maintain youthful function.",
      },
      {
        label: "Aids Youthful Aging",
        title: "Youthful Aging Support",
        icon: <Activates />,
        ingredients: "Resilience & Vitality",
        description:
          "Supports overall vitality and resilience, helping you maintain energy, focus, and physical capability as you age.",
      },
    ],
  },
];

const OrganSystemCard = ({
  index,
  data,
  isActive,
  onClick,
}: {
  index: number;
  data: Organ;
  isActive?: boolean;
  onClick: (id: number) => void;
}) => {
  return (
    <button
      className={`organ-systems__card ${isActive ? "organ-systems__card--active" : ""}`}
      onClick={() => onClick(index)}
    >
      <span className="organ-systems__card-number">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="organ-systems__card-icon">{data.icon}</div>
      <div className="organ-systems__card-label">{data.label}</div>
      <div className="organ-systems__card-arrow">
        <Arrow />
      </div>
    </button>
  );
};

const OrganDetailCard = ({ index, data }: { index: number; data: Organ }) => {
  return (
    <div className="organ-systems__detail">
      <div className="organ-systems__detail-content organ-systems__detail-content--active">
        <div className="organ-systems__detail-bg-icon">{data.icon}</div>
        <div className="organ-systems__detail-inner">
          <div className="organ-systems__detail-icon-wrapper">
            <div className="organ-systems__detail-icon">{data.icon}</div>
            <span className="organ-systems__detail-number">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="organ-systems__detail-text">
            <h3 className="organ-systems__detail-title">{data.title}</h3>

            <div className="organ-systems__detail-meta">
              <span className="organ-systems__detail-meta-line"></span>
              <span className="organ-systems__detail-ingredients">
                {data.ingredients}
              </span>
            </div>

            <p className="organ-systems__detail-description">
              {data.description}
            </p>

            <div className="organ-systems__detail-badge">
              <CircleCheck />
              <span>Clinically Dosed Ingredients</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const OrganSystem = () => {
  const [activeId, setActiveId] = useState(organSystems[0].id);

  const [activeOrganId, setActiveOrganId] = useState(0);

  const activeOrganSystem = useMemo(() => {
    setActiveOrganId(0);
    return organSystems.find((organSystem) => organSystem.id === activeId);
  }, [activeId]);

  const activeOrgan = useMemo(
    () => activeOrganSystem?.organs[activeOrganId],
    [activeOrganSystem, activeOrganId],
  );

  return (
    <section className={`organ-systems organ-systems--${activeId}`}>
      <div className="dimension-bg">
        <div className="grid-perspective">
          <div className="grid-plane--horizontal">&nbsp;</div>
          <div className="grid-plane--vertical">&nbsp;</div>
        </div>
        <div className="grid-glow">&nbsp;</div>
        <div className="grid-overlay">&nbsp;</div>
      </div>
      <SwitchBlock
        data={organSystems}
        activeId={activeId}
        setActiveId={setActiveId}
      >
        <div className="container">
          <div
            className={`interactive organ-systems__interactive--${activeId}`}
          >
            <div className="organ-systems__grid">
              {activeOrganSystem?.organs.map((organ, index) => (
                <OrganSystemCard
                  key={index}
                  index={index}
                  isActive={activeOrganId === index}
                  data={organ}
                  onClick={setActiveOrganId}
                />
              ))}
            </div>
            {activeOrgan && (
              <OrganDetailCard
                key={activeOrganId}
                index={activeOrganId}
                data={activeOrgan}
              />
            )}
          </div>
        </div>
      </SwitchBlock>
    </section>
  );
};
export default OrganSystem;
