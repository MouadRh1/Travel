export const convertPrice = (price, currency) => {
  const stringPrice = String(price);
  const numericPrice = parseFloat(stringPrice.replace(/[^\d.]/g, ""));

  switch (currency) {
    case "MAD":
      return `${(numericPrice * 10).toFixed(2)} د.م`;
    case "EUR":
      return `${(numericPrice * 1).toFixed(2)} €`;
    case "GBP":
      return `${numericPrice.toFixed(2)} £`;
    default:
      return `${price}`;
  }
};
