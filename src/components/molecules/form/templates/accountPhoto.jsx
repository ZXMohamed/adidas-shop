import { useState } from "react";
import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";
import FileInput from "../../../atoms/inputs/fileInput";
import { userPhoto } from "../../../../assets/photo/images";

function AccountPhoto({ show, errors, setFormValue }) {

    const { t } = useTranslation();

    const [photo, setPhoto] = useState(userPhoto);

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
        <main className={`w-full flex flex-col ${show ? "flex" : "hidden"}`}>
            <FileInput todo={ t(`form.inputs.photo.toDo`) } title={ t(`form.inputs.photo.title`) } photo={ photo } accept="image/*" onChange={ selectPhoto } className="cursor-pointer" photo_class_name={ "w-[200px] h-[200px] rounded-full m-5 shadow-2xl" } todo_class_name={ "max-sm:text-[14px] text-white text-shadow-2xs text-center" } title_class_name={ "text-center font-bold sm:text-[18px] text-white text-shadow-2xs" } />
            { errors?.photo && <span style={ { color: "#ff0000" } }><CircleX /> { errors?.photo?.message }</span> }
        </main>
    )
}

export default AccountPhoto;