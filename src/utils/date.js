export function secondsToData(seconds) {

    const date = new Date(seconds);

    return {
        dateTime: date.toLocaleString()
    }
}