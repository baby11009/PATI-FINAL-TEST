import "@styles/welcomeKit.css";

import { useMemo, type ReactNode } from "react";

type ComplimentaryItem = {
  name: string;
  price: number;
};

const WelcomeKitImageWrapper = ({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`w-1/2 h-full flex items-center justify-center object-cover object-center ${className}`}
    >
      {children}
    </div>
  );
};

const WelcomKitRow = ({ children }: { children?: ReactNode }) => {
  return <div className="flex justify-between mb-1.25">{children}</div>;
};

const WelcomeKitDivider = () => {
  return <hr className="w-full h-px bg-[#160505] my-2.5" />;
};

const complimentaryItems: ComplimentaryItem[] = [
  { name: "Signature Red Cup", price: 52 },
  { name: "Daily Ultimate Essentials Single-Serve Storage Box", price: 14 },
  {
    name: "5x Bonus Daily Ultimate Essentials Single-Serve Sachets",
    price: 34,
  },
];

const ComplimentaryItemCard = ({ data }: { data: ComplimentaryItem }) => {
  return (
    <WelcomKitRow>
      <div className="text-[18px] text-dark-red font-bold 750:font-medium w-6/10 750:w-65/100 py-1.25 leading-[1.3]">
        {data.name}
      </div>
      <div className="flex items-center gap-2.5 justify-end py-1.25 pl-1.25 ml-2.5">
        <div className="text-[16px] font-medium text-[#7e7e7e] text-right line-through">
          ${data.price}
        </div>
        <div className="text-[18px] text-dark-red font-bold text-right w-22.5 ">
          Free
        </div>
      </div>
    </WelcomKitRow>
  );
};

const WelcomeKit = () => {
  const savedMoney = useMemo(
    () => complimentaryItems.reduce((acc, curr) => acc + curr.price, 0),
    [complimentaryItems],
  );

  return (
    <div className="pt-5 750:pt-7.5  landing-page-welcome-kit-wrapper">
      <div className="flex items-center p-5 750:py-10 max-w-350 mx-auto w-full landing-page-welcome-kit">
        <div className="w-full lg:w-1/2  750:px-5">
          <div className="common-title pb-7.5">
            <h2 className="text-[28px]! tracking-[-.64px] 750:text-[40px]! uppercase 750:tracking-normal text-center 750:text-left">
              Get Started with IM8 for Daily Ultimate Nutrition
            </h2>
          </div>
          <WelcomeKitImageWrapper className="block md:hidden w-full">
            <img
              src="//im8health.com/cdn/shop/files/welcome-kit-sach.png?v=1761040602&amp;width=1200"
              alt="Welcome Kit"
              width="100%"
              height="100%"
            />
          </WelcomeKitImageWrapper>
          <WelcomKitRow>
            <div className="text-[18px] font-bold text-dark-red w-6/10 750:w-7/10">
              Daily Ultimate Essentials
            </div>
            <div className="text-[18px] font-bold text-dark-red text-right w-22.5">
              $162
            </div>
          </WelcomKitRow>
          <WelcomeKitDivider />
          <WelcomKitRow>
            <div className="text-[12px] font-bold text-[#7e7e7e]">
              FIRST TIME PURCHASE:
            </div>
          </WelcomKitRow>
          {complimentaryItems.map((item, id) => (
            <ComplimentaryItemCard key={id} data={item} />
          ))}
          <WelcomeKitDivider />
          <WelcomKitRow>
            <div className="text-[18px] font-bold 750:font-medium text-dark-red w-1/4 750:w-65/100">
              Total
            </div>
            <div className="flex items-center gap-2.5 justify-end py-1.25 pl-1.25 ml-2.5">
              <div className="text-[16px] font-medium text-[#7e7e7e] text-right">
                Save ${savedMoney}
              </div>
              <div className="text-[18px] text-dark-red font-bold text-right w-22.5 ">
                $162
              </div>
            </div>
          </WelcomKitRow>
          <button className="button w-full mt-7.5 750:mb-2.5">
            Get your Free IM8 Welcome Kit Now**
          </button>

          <ul className="flex flex-col 750:flex-row items-center 750:items-start justify-center w-full mt-3.75 750:mt-0">
            <li>
              <strong>30-Day</strong> money back guarantee
            </li>
            <li>
              <strong>Update</strong> or <strong>cancel</strong> anytime
            </li>
          </ul>
        </div>
        <WelcomeKitImageWrapper className="hidden md:block">
          <img
            src="//im8health.com/cdn/shop/files/welcome-kit-sach.png?v=1761040602&amp;width=1200"
            alt="Welcome Kit"
            width="100%"
            height="100%"
          />
        </WelcomeKitImageWrapper>
      </div>
    </div>
  );
};
export default WelcomeKit;
