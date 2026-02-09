export const formatStat = (value: number | string): string => {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numValue)) return String(value);

    // If it's a whole number, return as is
    if (Number.isInteger(numValue)) return String(numValue);

    // Otherwise, format to up to 2 decimal places, removing trailing zeros
    return numValue.toFixed(2).replace(/\.?0+$/, '');
};
