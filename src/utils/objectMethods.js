export function reverseObject(obj) {
    const reversed = {};
    Object.keys(obj).reverse().forEach(key => {
        reversed[key] = obj[key];
    });
    return reversed;
}