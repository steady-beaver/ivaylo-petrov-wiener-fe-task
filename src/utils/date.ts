/**
 * Format date as YYYYMMDD
 */
export const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}${month}${day}`;
};

/**
 * Format date string for display
 */
export const formatDateForDisplay = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

/**
 * Subtract months from a date
 */
export const subtractMonths = (date: Date, months: number): Date => {
    const newDate = new Date(date);
    newDate.setMonth(newDate.getMonth() - months);
    return newDate;
};

/**
 * Add months to a date
 */
export const addMonths = (date: Date, months: number): Date => {
    const newDate = new Date(date);
    newDate.setMonth(newDate.getMonth() + months);
    return newDate;
};

/**
 * Get the first day of a month
 */
export const getFirstDayOfMonth = (date: Date): Date => {
    return new Date(date.getFullYear(), date.getMonth(), 1);
};

/**
 * Get the last day of a month
 */
export const getLastDayOfMonth = (date: Date): Date => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

/**
 * Get month name from date
 */
export const getMonthName = (date: Date): string => {
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
};

/**
 * Calculate date ranges for months (past and future from current month)
 */
export const getMonthRanges = (pastMonths: number, futureMonths = 0): Array<{ start: string; end: string; label: string }> => {
    const ranges = [];
    const today = new Date();

    // Add past months (including current)
    for (let i = 0; i < pastMonths; i++) {
        const monthDate = subtractMonths(today, i);
        const firstDay = getFirstDayOfMonth(monthDate);
        const lastDay = i === 0 ? today : getLastDayOfMonth(monthDate);

        ranges.push({
            start: formatDate(firstDay),
            end: formatDate(lastDay),
            label: getMonthName(monthDate),
        });
    }

    // Add future months
    for (let i = 1; i <= futureMonths; i++) {
        const monthDate = addMonths(today, i);
        const firstDay = getFirstDayOfMonth(monthDate);
        const lastDay = getLastDayOfMonth(monthDate);

        ranges.unshift({
            start: formatDate(firstDay),
            end: formatDate(lastDay),
            label: getMonthName(monthDate),
        });
    }

    return ranges;
};
