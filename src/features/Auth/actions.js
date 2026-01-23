import {
    browserLocalPersistence, browserSessionPersistence,
    createUserWithEmailAndPassword,
    sendEmailVerification, sendPasswordResetEmail, setPersistence,
    signInWithEmailAndPassword, signOut
} from "firebase/auth";
import { auth } from "../../services/firebase";
import { createUser, uploadUserPhoto } from "../user/actions";



export const passwordResetEmail = (email) => {
    if (!email) return null;
    try {
        return sendPasswordResetEmail(auth, email)
    } catch (error) { 
        return { error: error.message }
    }
}

export const emailVerification = () => {
    try {
        return sendEmailVerification(auth.currentUser);
    }catch (error) {
        return { error: error.message }
    }
}

export const emailPasswordSignUp = async (email, password, firstName, lastName, age, gender, country, state, photo) => {
    console.log(email, password, firstName, lastName, age, gender, country, state, photo);
    if (!email || !password || !firstName || !lastName) return null;
    try {    
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        let photoUrl = null;
        if (photo) {
            const photoUpload = await uploadUserPhoto(credential.user.uid, photo);
            photoUrl = photoUpload.secure_url;
        }
        await createUser(credential.user.uid, { firstName, lastName, age, gender, country, state, photoUrl });
        return { credential, photoUrl };
    } catch (error) { 
        return { error: error.message }
    }
}

export const emailPasswordLogin = async (email, password, remember) => {
    try {
        await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
        return await signInWithEmailAndPassword(auth, email, password); //*(try catch) because : when credentials is wrong it throw error using (throw) so code stops here 
    } catch (error) {
        return {error : error.message}
    }
}

export const logout = async () => {
    return await signOut(auth);
}

