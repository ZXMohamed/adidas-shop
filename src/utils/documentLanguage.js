export function setDocumentLanguageAttributes(language) {
    switch (language) {
        case "en":
            document.documentElement.setAttribute("lang", language);
            document.documentElement.setAttribute("dir", "ltr");
            break;
        case "ar":
            document.documentElement.setAttribute("lang", language);
            document.documentElement.setAttribute("dir", "rtl");
            break;
        default:
            document.documentElement.setAttribute("lang", language);
            document.documentElement.setAttribute("dir", "ltr");
            break;
    }
}