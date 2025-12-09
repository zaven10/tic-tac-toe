export const generatePromoCode = (): string => {
  const MIN_CODE = 10000;
  const MAX_CODE = 89999;

  return String(
    Math.floor(MIN_CODE + Math.random() * (MAX_CODE - MIN_CODE + 1)),
  );
};
