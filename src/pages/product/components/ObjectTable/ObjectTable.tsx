import {
  GreenCheckCircle,
  GreenXMarkCircle,
  RedCheckCircle,
} from "@/assets/svgs";
import "@styles/objectTable.css";
import { useMemo, useState } from "react";

type FeatureStatus = "included" | "not_included";

type Feature = {
  label: string;
  status: FeatureStatus;
  detail?: string;
};

type FeatureComparison = {
  label: string;
  image: string;
  features: Feature[];
};

type ColumnPosition = "left" | "right";

const featureComparisons: FeatureComparison[] = [
  {
    label: "Daily Ultimate Essentials",
    image: "https://im8health.com/cdn/shop/files/sachet-thumb.png?v=1761040601",
    features: [
      {
        status: "included",
        label: "Superfoods, Greens, Fruits, Herbs",
      },
      {
        status: "included",
        label: "Clinical Dosed B Vitamins",
      },
      {
        status: "included",
        label: "30mcg Clinical Dosed Vitamin D3",
      },
      {
        status: "included",
        label: "40mcg Clinical Dosed Vitamin K2",
      },
      {
        status: "included",
        label: "100mg Clinical Dosed CoQ10",
      },
      {
        status: "included",
        label: "1000mg Clinical Dosed MSM",
      },
      {
        status: "included",
        label: "3g Prebiotic fiber",
        detail: "50% more",
      },
      {
        status: "included",
        label: "900mg Clinical Dosed Vitamin C",
        detail: "114% more",
      },
      {
        status: "included",
        label: "4.2mg Clinical Dosed Riboflavin",
        detail: "110% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
      {
        status: "included",
        label: "65mg Magnesium",
        detail: "150% more",
      },
    ],
  },
  {
    label: "Leading Greens Powder",
    image:
      "https://im8health.com/cdn/shop/files/179-_Converted_B_1.png?v=1730093105",
    features: [
      { status: "included", label: "Superfoods, Greens, Fruits, Herbs" },
      { status: "included", label: "Clinical Dosed B Vitamins" },
      { status: "not_included", label: "No Vitamin D3" },
      { status: "not_included", label: "Vitamin K2 dosage not disclosed" },
      { status: "not_included", label: "CoQ10 dosage not disclosed" },
      { status: "not_included", label: "No MSM" },
      { status: "not_included", label: "2g Prebiotic fiber" },
      { status: "not_included", label: "420mg Vitamin C" },
      { status: "not_included", label: "2mg Riboflavin" },
      { status: "not_included", label: "26mg Magnesium" },
      { status: "not_included", label: "2mg Riboflavin" },
      { status: "not_included", label: "26mg Magnesium" },
      { status: "not_included", label: "2mg Riboflavin" },
      { status: "not_included", label: "26mg Magnesium" },
      { status: "not_included", label: "2mg Riboflavin" },
      { status: "not_included", label: "26mg Magnesium" },
      { status: "not_included", label: "2mg Riboflavin" },
      { status: "not_included", label: "26mg Magnesium" },
      { status: "not_included", label: "2mg Riboflavin" },
      { status: "not_included", label: "26mg Magnesium" },
      { status: "not_included", label: "2mg Riboflavin" },
      { status: "not_included", label: "26mg Magnesium" },
    ],
  },
];

const ColumnCell = ({
  position,
  data,
}: {
  position: ColumnPosition;
  data: Feature;
}) => {
  return (
    <div className="object-table-column-cell">
      <div className="object-table-column-cell-content">
        {data.status === "not_included" ? (
          <GreenXMarkCircle />
        ) : position === "left" ? (
          <RedCheckCircle />
        ) : (
          <GreenCheckCircle />
        )}
        <div className="flex-1">
          <div className="text highlight">{data.label}</div>
          {data.detail && <div className="text">({data.detail})</div>}
        </div>
      </div>
    </div>
  );
};

const ObjectTableColumn = ({
  data,
  position,
  showFull,
}: {
  data: FeatureComparison;
  position: ColumnPosition;
  showFull?: boolean;
}) => {
  const renderCells = useMemo(
    () => (showFull ? data.features : data.features.slice(0, 10)),
    [data.features, showFull],
  );

  return (
    <div className="object-table-inneroverlay-column">
      <div
        className={`object-table-main-column ${!showFull ? "object-table-show-less" : ""} object-table-${position}-column`}
      >
        <div className="object-table-column-header">
          <div className="object-table-column-header-content">
            <div className="object-table-column-header-content-image">
              <img
                src={data.image}
                alt=""
                width="170"
                height="225"
                loading="lazy"
              ></img>
            </div>
            <div className="object-table-column-header-content-text">
              {data.label}
            </div>
          </div>
        </div>
        <div>
          {renderCells.map((feature, id) => (
            <ColumnCell key={id} position={position} data={feature} />
          ))}
        </div>
      </div>
    </div>
  );
};

const ObjectTable = () => {
  const [showFull, setShowFull] = useState(false);

  return (
    <div className="relative bg-[#eae0d2]">
      <div className="page-width">
        <div className="object-table">
          <div className="object-table-title common-title">
            <h2>IM8: The New Gold Standard</h2>
          </div>
          <div className="object-table-inneroverlay">
            <div className="object-table-inneroverlay-table">
              {featureComparisons.map((feature, id) => (
                <ObjectTableColumn
                  key={id}
                  showFull={showFull}
                  position={id === 0 ? "left" : "right"}
                  data={feature}
                />
              ))}
            </div>
            {!showFull && (
              <div
                className="object-table-column-seemore"
                onClick={() => setShowFull(true)}
              >
                See More
              </div>
            )}
          </div>
          <div className="object-table-button-wrapper">
            <button className="button">View Supplement Facts</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ObjectTable;
