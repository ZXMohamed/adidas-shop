import { useState } from "react";
import placeholder from "../../../../assets/photo/button/select photo.png"
import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";

function AccountPhoto({ show, errors, setFormValue }) {

    const { t } = useTranslation();

    const [photo, setPhoto] = useState(placeholder);

    const selectPhoto = (e) => {
        let photo = e.currentTarget.files[0];
        if (photo) {
            let fileReader = new FileReader();
            fileReader.readAsDataURL(photo);
            fileReader.onload = function () {
                setPhoto(fileReader.result);
            }
        }
        setFormValue("photo", photo ?? null, { shouldValidate: true });
    }

    return (
        <main className="formuserphotoselect" style={ { display: show ? "flex" : "none" } }>
            <label htmlFor="photoselector" className="h-100 w-100 d-flex justify-content-center align-items-center flex-column">
                <img src={ photo } alt="selector" />
                <span>{t(`signUp.form.inputs.photo.toDo`)}</span>
                <span>{t(`signUp.form.inputs.photo.title`)}</span>
            </label>
            <input id="photoselector" type="file" accept="image/*" style={ { display: "none" } } onChange={ selectPhoto } autoComplete="file" />
            {errors?.photo && <span style={{color:"#ff0000"}}><CircleX /> {errors?.photo?.message}</span>}
        </main>
    )
}

export default AccountPhoto;