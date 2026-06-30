import { ThemeModeStorage } from "./adapters/ThemeModeStorage";
import type { Mode } from "./domain/types";
import { resolveTheme } from "./utils/resolveTheme";
import { validateMode } from "./utils/validateMode";
import { DomThemeApplier } from "./adapters/DomThemeApplier";

class ModeToggler {
    #domThemeApplier: DomThemeApplier;
    #themeModeStorage: ThemeModeStorage;
    #mode: Mode = 'system';

    constructor(
        domThemeApplier: DomThemeApplier,
        themeModeStorage: ThemeModeStorage,
    ) {
        this.#domThemeApplier = domThemeApplier;
        this.#themeModeStorage = themeModeStorage;
    }

    init() {
        this.#mode = this.getCurrentMode();
        this.setThemeByMode(this.#mode);
        this.saveModeToStorage(this.#mode);
        this.bindTogglers();
        this.updateTogglersByMode(this.#mode);
        this.bindSystemThemeChange();
    }

    setThemeByMode(mode: Mode) {
        const theme = resolveTheme(mode);

        this.#domThemeApplier.applyTheme(theme);
    }

    getCurrentMode() {
        return validateMode(this.#themeModeStorage.getMode());
    }

    saveModeToStorage(mode: Mode) {
        this.#themeModeStorage.saveMode(mode);
    }

    bindTogglers() {
        const themeTogglers = document.querySelectorAll('[data-theme-toggler]');

        themeTogglers.forEach(toggler => {
            toggler.addEventListener('change', this.handleModeChange.bind(this));
        });
    }

    updateTogglersByMode(mode: Mode) {
        const themeTogglers = document.querySelectorAll('input[data-theme-toggler]') as NodeListOf<HTMLInputElement>;

        themeTogglers.forEach(toggler => {
            toggler.checked = mode === toggler.value;
        });
    }

    handleModeChange(event: Event) {
        const target = event.target as HTMLInputElement;
        if (!target.checked) {
            return;
        }

        const mode = validateMode(target.value);

        this.#mode = mode;
        this.setThemeByMode(mode);
        this.saveModeToStorage(mode);
    }

    bindSystemThemeChange() {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
            if (this.#mode === 'system') {
                this.setThemeByMode('system');
            }
        });
    }
}

export {
    ModeToggler,
}
