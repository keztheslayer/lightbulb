import type { Theme } from "../domain/types";

class DomThemeApplier {
    applyTheme(theme: Theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }
}

export {
    DomThemeApplier,
}
