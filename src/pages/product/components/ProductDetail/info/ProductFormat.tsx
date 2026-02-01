type ProductFormatData = {
  id: string;
  image: string;
  name: string;
  mass: string;
  price: number;
  badge?: string;
};

const mockData: ProductFormatData[] = [
  {
    id: "jar",
    image:
      "https://im8health.com/cdn/shop/files/UX-Input_1.jpg?v=8068906590217553853",
    name: "Forever Jar",
    mass: "354g",
    price: 4.73,
    badge: "Most popular",
  },
  {
    id: "single-serve",
    image:
      "https://im8health.com/cdn/shop/files/UX-Input_2.jpg?v=4366596284312861834",
    name: "Single-Serve Sachets",
    mass: "354g",
    price: 5.21,
  },
];

const ProductFormat = ({ data }: { data?: ProductFormatData[] }) => {
  const renderData = data || mockData;

  return (
    <div className="product-form-input">
      <div className="form-label">1. Select Format:</div>
      <div className="product-variant-options">
        {renderData.map((formatOpt, id) => (
          <div key={id} className="product-variant-option-wrapper">
            <input
              type="radio"
              defaultChecked={id === 0}
              name="Format"
              id={formatOpt.id}
            />
            <label htmlFor={formatOpt.id} className="w-full h-full">
              <img
                src={formatOpt.image}
                alt=""
                width={60}
                height={"100%"}
                className="product-variant-option-image"
              />
              <div className="py-4 px-3.5">
                {formatOpt.badge && (
                  <div className="variant-best-value">{formatOpt.badge}</div>
                )}
                <div className="variant-name">{formatOpt.name}</div>
                <div className="variant-option-bottom">
                  ({formatOpt.mass})
                  <span>${formatOpt.price} AUD / serving</span>
                </div>
              </div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ProductFormat;
