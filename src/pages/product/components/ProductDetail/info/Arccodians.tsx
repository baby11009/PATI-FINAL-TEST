import { useRef, useState } from "react";

type ContentType =
  | {
      type: "text";
      value: string[];
    }
  | {
      type: "num-list";
      value: string[];
    };

type Arccodian = {
  title: string;
  content: ContentType;
};

const mockData: Arccodian[] = [
  {
    title: "Ingredients",
    content: {
      type: "text",
      value: [
        "Our comprehensive formula combines 92 nutrient-rich ingredients to fuel your body with everything it needs for optimal health. Packed with essential vitamins, minerals, antioxidants, superfoods, greens, pre-pro-post-biotics and clinical dosages of CoQ10 and MSM.*",
      ],
    },
  },
  {
    title: "Third-Party Tested",
    content: {
      type: "text",
      value: [
        "Every ingredient and dosage in IM8 is third-party tested. This guarantees that what you see on the label is what you get, so you know exactly what you’re putting into your body.",
      ],
    },
  },
  {
    title: "How to Enjoy",
    content: {
      type: "num-list",
      value: [
        "Scoop out one serving (12 grams)",
        "Add 8-12 oz of cold water, juice, smoothie, or your favorite drink (Use less liquid for a stronger taste)",
        "Shake or blend well then enjoy",
      ],
    },
  },
  {
    title: "Tasting Notes",
    content: {
      type: "text",
      value: [
        "Experience a delightful blend with earthy undertones, a subtle tartness, and a hint of chocolate, culminating in a smooth acai and mixed berries finish.",
      ],
    },
  },
];

const RenderText = ({ data }: { data: string[] }) => {
  return (
    <>
      {data.map((text, id) => (
        <p key={id}>{text}</p>
      ))}
    </>
  );
};

const RenderNumList = ({ data }: { data: string[] }) => {
  return (
    <ol className=" list-decimal">
      {data.map((text, id) => (
        <li key={id}>{text}</li>
      ))}
    </ol>
  );
};

const RenderContent = ({ data }: { data: ContentType }) => {
  if (data.type === "text") {
    return <RenderText data={data.value} />;
  }

  if (data.type === "num-list") {
    return <RenderNumList data={data.value} />;
  }
};

const RenderAccordian = ({ data }: { data: Arccodian }) => {
  const [isOpen, setIsOpen] = useState(false);
  const answerContainer = useRef<HTMLDivElement>(null);

  return (
    <li data-open={isOpen} onClick={() => setIsOpen((prev) => !prev)}>
      <div className="question">
        <h4>{data.title}</h4>
      </div>
      <div
        className="answer"
        ref={answerContainer}
        style={
          isOpen
            ? {
                maxHeight: answerContainer.current
                  ? answerContainer.current.scrollHeight
                  : 300,
                opacity: 1,
              }
            : { maxHeight: 0, padding: "0", opacity: 0 }
        }
      >
        <div>
          <RenderContent data={data.content} />
        </div>
      </div>
    </li>
  );
};

const Arccodians = () => {
  return (
    <div className="meta-accordions-detail">
      <ul className="accordion">
        {mockData.map((arccodian, id) => (
          <RenderAccordian data={arccodian} key={id} />
        ))}
      </ul>
    </div>
  );
};
export default Arccodians;
