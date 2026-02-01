function removeTrailingZero(num: string) {
  return num.replace(/\.0$/, "");
}

export function formatCount(value: number): string {
  if (value < 1000) return value.toString();

  if (value < 1_000_000) {
    const k = value / 1000;
    return `${removeTrailingZero(k.toFixed(1))}k+`;
  }

  const m = value / 1_000_000;
  return `${removeTrailingZero(m.toFixed(1))}M+`;
}

export const formatMoney = (value: number): string => {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};
