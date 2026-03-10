import dbPaths from "../../data/dbPaths.json"; 
import storagePaths from "../../data/storagePaths.json"; 
import { db } from "../../services/firebase";
import { get, ref, set } from "firebase/database";
import { uploadFile } from "../../services/storage";


export const getUserPublicDataById = async (id) => {
    if (!id) return null;
    return await get(ref(db, dbPaths.users + "/" + id + "/" + "public"));
}

export const getUserPrivateDataById = async (id) => {
    if (!id) return null;
    return await get(ref(db, dbPaths.users + "/" + id ));
}

export const createUser = async (id, data) => { 
    if (!id || !data) return null;
    
    const userData = {
        public: {
            name: data.firstName + " " + data.lastName
        }
    };
    
    if (data.age) userData.age = data.age;
    if (data.gender) userData.gender = data.gender;
    if (data.country) userData.country = data.country;
    if (data.state) userData.state = data.state;
    if (data.photoUrl) userData.public.photo = data.photoUrl;

    return await set(ref(db, dbPaths.users + "/" + id), userData);
}

export const uploadUserPhoto = async (id, photo) => { //$ set in service
    if (!id || !photo) return null;

    return await uploadFile(photo, storagePaths.users, id, id);
}