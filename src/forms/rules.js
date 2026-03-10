export const rules = {
    nameMin: 1,
    nameMax: 50,
    ageMin: 10,
    ageMax: 80,
    passwordPattern: /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/,
    userPhotoMaxSizeMB: 5,
}