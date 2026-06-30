import type { Mode } from '../domain/types';
import { LocalStorageClient } from './LocalStorageClient';

const THEME_MODE_KEY = 'lightbulb-mode';

export class ThemeModeStorage {
    constructor(private client: LocalStorageClient) {}

    getMode(): Mode | null {
        return this.client.get(THEME_MODE_KEY) as Mode | null;
    }

    saveMode(mode: Mode): void {
        this.client.set(THEME_MODE_KEY, mode);
    }
}
