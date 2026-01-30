import themes from "../data/theme.json";

export function toggleTheme() {
    const theme = parseInt(localStorage.getItem("theme"));
    if (theme) {
        if (themes.length > theme + 1) {
            document.documentElement.classList.replace(themes[theme], themes[theme + 1]);
            localStorage.setItem("theme", theme + 1);
        } else {
            document.documentElement.classList.replace(themes[theme], themes[0]);
            localStorage.setItem("theme", 0);
        }
    } else {
        document.documentElement.classList.add(themes[1]);
        localStorage.setItem("theme", 1);
    }
}

export function applyTheme() {
    document.documentElement.classList.add(themes[localStorage.getItem("theme") || 0]);
}