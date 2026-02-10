export function normalize(value) {

    if (value >= 1000000) {
        const millions = value / 1000000;
        return cleanValue(millions % 1 === 0 ? millions : millions.toFixed(1)) + 'M';
    }

    if (value >= 1000) {
        const thousands = value / 1000;
        return cleanValue(thousands % 1 === 0 ? thousands : thousands.toFixed(1)) + 'K';
    }

    return value.toString();
}

export function cleanValue (value) {
    const stringValue = value.toString();
    return stringValue.split(".")[1] === "0" ? stringValue.replace(".0", "") : stringValue; 
}