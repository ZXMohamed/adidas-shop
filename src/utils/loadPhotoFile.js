export const loadPhoto = (file,onSuccess) => {
    let photo = file;
    if (photo) {
        let fileReader = new FileReader();
        fileReader.readAsDataURL(photo);
        fileReader.onload = function () {
            onSuccess(fileReader.result)
        }
    }
}