import { formatMoney } from "@/utils/number";

type Subscribe = {
  id: string;
  day: number;
  bill: number;
  weeks: number;
  save: number;
  holidayBadge?: string;
  badge?: string;
  special?: boolean;
  descriptions: string[];
};

const mockData: Subscribe[] = [
  {
    id: "90day",
    day: 90,
    bill: 426,
    weeks: 12,
    save: 30,
    holidayBadge: "NEW YEAR OFFER",
    badge: "BEST VALUE",
    special: true,
    descriptions: [
      "🎓 Exclusive Access to 90 Day IM8 Transformation Program (see below)",
      "💰 Maximum savings - lowest price per serving",
      "👦 Share with family and friends",
      "🎁 Free Daily Ultimate Mixer (US$18)",
      "🚚 Free Shipping to US, UK, CA, and most of EU and APAC",
      "⏸️ Cancel or pause anytime",
      "🎁 Free Welcome Kit: Signature Red Cup + 5 Travel Sachets (US$18)",
    ],
  },
  {
    id: "30day",
    day: 30,
    bill: 162,
    weeks: 4,
    save: 20,
    descriptions: [
      "30-day money back guarantee",
      "Cancel or pause anytime",
      "Free Shipping to US, UK, CA, and most of EU and APAC",
      "Free Welcome Kit: Signature Red Cup + 5 Travel Sachets (US$18)",
    ],
  },
];

function getMaxSave(subscribes: Subscribe[]): number {
  let maxSave = 0;

  for (const item of subscribes) {
    if (item.save > maxSave) {
      maxSave = item.save;
    }
  }

  return maxSave;
}

const ProductSubscribe = ({ data }: { data?: Subscribe[] }) => {
  const renderData = data || mockData;
  const maxSave = getMaxSave(renderData);
  return (
    <div className="product-form-input plan">
      <div className="form-label">2. Subscribe & Save:</div>
      <div className="product-variant-options">
        {renderData.map((subscribeOpts, id) => (
          <div
            key={id}
            className={`product-variant-option-wrapper ${subscribeOpts.special ? "quarterly-variant-wrapper" : ""}`}
          >
            <input
              type="radio"
              name="Plan"
              defaultChecked={id === 0}
              id={subscribeOpts.id}
            />
            <label htmlFor={subscribeOpts.id}>
              <span className="variant-option-checkbox"></span>
              <div className="w-full">
                {subscribeOpts.holidayBadge && (
                  <div className="variant-holiday-deal-badge">
                    {subscribeOpts.holidayBadge}
                  </div>
                )}
                {subscribeOpts.badge && (
                  <div className="variant-best-value">
                    {subscribeOpts.badge}
                  </div>
                )}
                <div className="variant-option-top">
                  <span className="variant-name">
                    {subscribeOpts.day}-Day Supply{" "}
                    <span
                      {...(maxSave === subscribeOpts.save
                        ? { style: { color: "#16A34A" } }
                        : {})}
                    >
                      (Save {subscribeOpts.save}%)
                    </span>
                  </span>
                  <span className="variant-option-price">
                    ${subscribeOpts.bill / (subscribeOpts.weeks / 4)} /mo
                  </span>
                </div>
                <div className="variant-option-bottom">
                  <span className="variant_servings_new">
                    Billed ${formatMoney(subscribeOpts.bill)} AUD every 12 weeks
                  </span>
                  <span className="variant_servings_price_new">
                    $4.73 AUD / serving
                  </span>
                </div>
                <ul className="variant-option-description">
                  {subscribeOpts.descriptions.map((desc, id) => (
                    <li key={id}>{desc}</li>
                  ))}
                </ul>
              </div>
            </label>
          </div>
        ))}
        <div className="text-center">
          <a href="#" className="one-time-purchase-link">
            One Time Purchase
            <span className="otp-price">
              <span className="formatted-price"> $203</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};
export default ProductSubscribe;
