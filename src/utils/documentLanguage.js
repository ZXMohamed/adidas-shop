export function setDocumentLanguageAttributes(language) {

    const cleanLanguageCode = language.split(["-","_"],)[0].toLowerCase();
    
    switch (cleanLanguageCode) {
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