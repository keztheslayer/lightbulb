import { ModeToggler} from './ModeToggler';
import { DomThemeApplier } from './adapters/DomThemeApplier';
import { LocalStorageClient } from './adapters/LocalStorageClient';
import { ThemeModeStorage } from './adapters/ThemeModeStorage';

const domThemeApplier = new DomThemeApplier();
const themeModeStorage = new ThemeModeStorage(new LocalStorageClient());
const toggler = new ModeToggler(domThemeApplier, themeModeStorage);

toggler.init();
