export function validateIranNationalId(value: string) {
  if (!/^\d{10}$/.test(value)) return false;

  const check = parseInt(value[9]);
  const sum = Array.from(
    { length: 9 },
    (_, i) => parseInt(value[i]) * (10 - i)
  ).reduce((a, b) => a + b, 0);
  const remainder = sum % 11;

  return (
    (remainder < 2 && check === remainder) ||
    (remainder >= 2 && check === 11 - remainder)
  );
}
