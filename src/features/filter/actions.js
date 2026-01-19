export const checkFilter = (filter, data) => {

    if (!filter.gender[data["category"]]) {
        return false;
    }
    if (filter.size.allsize) {

    }
    else if (!Object.values(data["size"]).includes(parseInt(filter.size.value))) {
        return false;
    }
    if (!(data["price"] >= filter.price.min && data["price"] <= filter.price.max)) {
        return false;
    }

    let colorval = false;
    for (const color of Object.values(data["color"])) {
        colorval = colorval || filter.colors[color];
    }
    if (!colorval) {
        return false;
    }

    return true;

}//$improve logic