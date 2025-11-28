module.exports = {
    isEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
    notEmpty(str) {
        return typeof str === 'string' && str.trim().length > 0;
    },
    inRange(n, min, max) {
        return Number.isInteger(n) && n >= min && n <= max;
    },
    isStatus(status) {
        return ['want', 'reading', 'read'].includes(status);
    }
};
