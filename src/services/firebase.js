import { app } from "../config/firebaseconfig";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

export const auth = getAuth(app);
export const db = getDatabase(app); 