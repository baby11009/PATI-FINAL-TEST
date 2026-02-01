import "@styles/breakdown.css";

type BreakdownItemData = {
  label: string;
  price: number;
};

const BreakDownStatic = () => {
  return (
    <div className="breakdown-lists-mainstatic">
      <div className="breakdown-lists-innerstatic-videoimage">
        <img
          src="//im8health.com/cdn/shop/files/desktop_comparison-pill_2x_0da77b74-6605-4244-8e13-4c0e828ceb71.png?v=1730719244&amp;width=1346"
          alt=""
          width="1346"
          height="1032"
          loading="lazy"
          className="desktop-only"
        ></img>
        <img
          src="//im8health.com/cdn/shop/files/mobile_comparison-pill_2x_6cee01aa-3c78-4fa8-89f6-0c9d6ed725cb.png?v=1730719345&amp;width=750"
          alt=""
          width="750"
          height="1354"
          loading="lazy"
          className="mobile-only"
        />
      </div>
    </div>
  );
};

const breakdowns: BreakdownItemData[] = [
  { label: "Multivitamins, Minerals & Antioxidants", price: 66 },
  { label: "Superfoods, Greens & Fruits", price: 73 },
  { label: "Immunity", price: 30 },
  { label: "Electrolytes", price: 75 },
  { label: "Adaptogens & Super Mushrooms", price: 56 },
  { label: "Prebiotics, Probiotics & Postbiotics", price: 75 },
  { label: "CoQ10 (Heart Vitality)", price: 56 },
  { label: "MSM (Joint & Muscle Vitality)", price: 40 },
  { label: "Essential Amino Acids", price: 30 },
];

const BreakDownItem = ({ data }: { data: BreakdownItemData }) => {
  return (
    <div className="breakdown-list-item">
      <div className="breakdown-list-item-content">
        <p className="breakdown-list-item-content-title">{data.label}</p>
        <div className="breakdown-list-item-content-price">
          <s>${data.price}</s>
        </div>
      </div>
    </div>
  );
};

const ShopNowBtn = () => {
  return <button className="button">Show now</button>;
};

const BreakDownMainDetail = () => {
  return (
    <div className="breakdown-lists-mainsides">
      <div className="breakdown-lists-innersides">
        <div className="breakdown-lists-mainleft">
          <div className="breakdown-lists-innerleft">
            <div className="common-inner-title ">
              <h2 className="desktop-only">
                Replaces 16 Supplements.
                <br /> Saving You Money.
              </h2>

              <h2 className="mobile-only">
                Replaces <br />
                16 Supplements, Saving You Money.
              </h2>
            </div>
            <div className="desktop-only mt-6">
              <ShopNowBtn />
            </div>
          </div>
        </div>
        <div className="breakdown-lists-mainright">
          <div className="breakdown-lists-innerright-maincenter">
            <div className="savings-badge" aria-label="Annual savings badge">
              <div className="savings-badge__title">ANNUAL SAVINGS</div>
              <div className="savings-badge__amount">$2,532 - $3,000</div>
              <div className="savings-badge__per">per year</div>
              <div className="savings-badge__footnote">
                <span className="badge-footnote--desktop">
                  when switching to IM8
                </span>
                <span className="badge-footnote--mobile">
                  when switching <br /> to IM8
                </span>
              </div>
            </div>
            <img
              src="//im8health.com/cdn/shop/files/sachet-box.png?v=1761040602&amp;width=838"
              alt=""
              width="838"
              height="1208"
              loading="lazy"
              className="desktop-only"
            />
            <img
              src="//im8health.com/cdn/shop/files/sachet-box.png?v=1761040602&amp;width=838"
              alt=""
              width="838"
              height="1208"
              loading="lazy"
              className="mobile-only"
            />
          </div>
          <div className="breakdown-lists-innerright-maindetail">
            <div className="breakdown-lists-innerright-maindetail-innerdetail">
              <div className="common-inner-title desktop-only">
                <h2>Monthly Breakdown</h2>
              </div>
              <div className="breakdown-list-wrapper">
                {breakdowns.map((bd, id) => (
                  <BreakDownItem key={id} data={bd} />
                ))}
              </div>
              <div className="breakdown-list-compare-wrapper">
                <div className="breakdown-list-compare">
                  <div className="breakdown-list-compare-top">
                    <p className="text-[14px] 750:text-[13px] 990:text-[14px] text-dark-red leading-[135%]">
                      Your Traditional Supplements
                    </p>
                    <p className="font-nb-architekt text-dark-red text-[14px] 750:text-[13px] 990:text-[16px] font-bold leading-[135%] uppercase tracking-[.32px]">
                      <s>$545</s>
                    </p>
                  </div>
                  <div className="breakdown-list-compare-bottom">
                    <p className="text-[14px] 750:text-[13px] 990:text-[16px] text-dark-red font-bold leading-[135%]">
                      IM8 Daily Ultimate Essentials
                    </p>
                    <p className="font-nb-architekt text-dark-red text-[14px] 750:text-[13px] 990:text-[16px] font-bold leading-[135%] uppercase tracking-[.32px]">
                      $162
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5.25 mobile-only">
                <div className="flex items-center justify-center">
                  <ShopNowBtn />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BreakDown = () => {
  return (
    <div className="bg-[#f5eaea]">
      <div className="page-width relative">
        <BreakDownStatic />
        <BreakDownMainDetail />
      </div>
    </div>
  );
};
export default BreakDown;
