import { app } from "../config/firebaseconfig";
import { getDatabase } from "firebase/database";

export const db = getDatabase(app) 