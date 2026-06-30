import { Mode } from "../domain/types";

export function validateMode(mode: string | null): Mode {
    if (mode !== 'manual-light' && mode !== 'manual-dark' && mode !== 'system') {
        return 'system';
    }

    return mode;
}
