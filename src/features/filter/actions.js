export const checkFilter = (filter, { category, size, price, colors }) => {

    if (checkCategory(filter, category) && checkSize(filter, size) && checkPrice(filter, price) && checkColor(filter, colors)) {
        return true;
    }

    return false;
}

const checkCategory = (filter, category) => Object.hasOwn(filter.category, category) && filter.category[category];

const checkSize = (filter, size) => filter.size.allSize || size.includes(parseInt(filter.size.value));

const checkPrice = (filter, price) => !isNaN(price) && !isNaN(filter.price.min) && !isNaN(filter.price.min) && (price >= filter.price.min && price <= filter.price.max);

const checkColor = (filter, colors) => colors.some(color => filter.colors[color]);