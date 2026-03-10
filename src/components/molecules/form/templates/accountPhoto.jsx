import { useCallback, useState } from "react";
import { CircleX } from "lucide-react";
import { useTranslation } from "react-i18next";
import FileInput from "../../../atoms/inputs/fileInput";
import { userPhoto } from "../../../../assets/photo/images";
import { loadPhoto } from "../../../../utils/loadPhotoFile";

function AccountPhoto({ show, errors, setFormValue }) {

    const { t } = useTranslation();

    const [photo, setPhoto] = useState(userPhoto);
    
    const selectPhoto = useCallback((e) => {
        const photo = e.currentTarget.files[0];
        if (photo) {        
            loadPhoto(photo, (result) => { setPhoto(result); });
        } else {
            setPhoto(userPhoto);
        }
        setFormValue("photo", photo ?? null, { shouldValidate: true });
    }, [setFormValue]);

    return (
        <main className={`w-full flex flex-col ${show ? "flex" : "hidden"}`}>
            <FileInput todo={ t(`form.inputs.accountPhotoTitles.toDo`) } title={ t(`form.inputs.accountPhotoTitles.title`) + t(`form.inputState.optional`) } photo={ photo } accept="image/*" onChange={ selectPhoto } className="cursor-pointer" photo_class_name={ "w-[200px] h-[200px] rounded-full m-5 shadow-2xl" } todo_class_name={ "max-sm:text-[14px] text-white text-shadow-2xs text-center" } title_class_name={ "text-center font-bold sm:text-[18px] text-white text-shadow-2xs" } />
            { errors?.photo && <span className="flex justify-center items-center gap-1 text-error text-[14px]"><CircleX /> { errors?.photo?.message }</span> }
        </main>
    )
}

export default AccountPhoto;