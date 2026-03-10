export const rules = {
    nameMin: 1,
    nameMax: 50,
    ageMin: 10,
    ageMax: 80,
    passwordPattern: /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/,
    userPhotoMaxSizeMB: 5,
    addressMin:1,
    addressMax: 200,
    phonePattern: /^\+?[0-9\s\-()]{7,15}$/,
    pinPattern: /^\d{5}(-\d{4})?$/
}