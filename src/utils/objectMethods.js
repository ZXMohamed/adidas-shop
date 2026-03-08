export function reverseObject(obj) {console.log(obj);
    const reversed = {};
    Object.keys(obj).reverse().forEach(key => {
        reversed[key] = obj[key];
    });
    return reversed;
}