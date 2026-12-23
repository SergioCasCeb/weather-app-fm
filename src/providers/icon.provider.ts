import {
  provideLucideIcons,
  LucideSearch,
  LucideSettings,
  LucideChevronDown,
  LucideBan,
  LucideCheck,
  LucideLoaderCircle,
  LucideRefreshCw,
} from '@lucide/angular';

function provideIcons() {
  return provideLucideIcons(
    LucideSearch,
    LucideSettings,
    LucideChevronDown,
    LucideBan,
    LucideCheck,
    LucideLoaderCircle,
    LucideRefreshCw,
  );
}

export default provideIcons;
