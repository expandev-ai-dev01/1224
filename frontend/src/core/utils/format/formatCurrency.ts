/**
 * @utility formatCurrency
 * @summary Formats a number as currency in Brazilian Real (BRL)
 * @domain core
 * @category formatting
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};
