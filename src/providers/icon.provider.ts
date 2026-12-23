import {
  provideLucideIcons,
  LucideSearch,
  LucideSettings,
  LucideChevronDown,
  LucideBan,
  LucideCheck,
  LucideLoaderCircle,
} from '@lucide/angular';

function provideIcons() {
  return provideLucideIcons(
    LucideSearch,
    LucideSettings,
    LucideChevronDown,
    LucideBan,
    LucideCheck,
    LucideLoaderCircle,
  );
}

export default provideIcons;
