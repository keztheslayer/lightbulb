import { type Mode, type Theme } from "../domain/types";
import { getSystemTheme } from "./getSystemTheme";

export function resolveTheme(mode: Mode): Theme {
    if (mode === 'manual-light') {
        return 'light';
    }
    if (mode === 'manual-dark') {
        return 'dark';
    }
    return getSystemTheme();
}
