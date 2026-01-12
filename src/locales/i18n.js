import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import AR_Pages from "./languages/ar/pages.json";
import AR_Alert from "./languages/ar/alert.json";
import AR_FormMsgs from "./languages/ar/formMsgs.json";
import EN_Pages from "./languages/en/Pages.json";
import EN_Alert from "./languages/en/alert.json";
import EN_FormMsgs from "./languages/en/formMsgs.json";

const resources = {
    en: {
        translation: {...EN_Pages, ...EN_Alert, ...EN_FormMsgs}
    },
    ar: {
        translation: {...AR_Pages, ...AR_Alert, ...AR_FormMsgs}
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: "en",
    });

export default i18n;