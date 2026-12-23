import { computed, Signal, signal } from '@angular/core';
import { IconName } from './icons-config';

import {
  LucideSearch,
  LucideSettings,
  LucideChevronDown,
  LucideBan,
  LucideCheck,
  LucideLoaderCircle,
  LucideRefreshCw,
  type LucideIcon,
} from '@lucide/angular';

const ICON_REGISTRY = new Map<IconName, LucideIcon>([
  ['search', LucideSearch],
  ['settings', LucideSettings],
  ['chevron-down', LucideChevronDown],
  ['ban', LucideBan],
  ['check', LucideCheck],
  ['loader-circle', LucideLoaderCircle],
  ['refresh-cw', LucideRefreshCw],
]);

/**
 * Converts an icon name string or signal to a LucideIcon signal
 */
export function toIcon(iconName: IconName | Signal<IconName>): Signal<LucideIcon> {
  if (typeof iconName === 'string') {
    return signal(getIcon(iconName)).asReadonly();
  }

  return computed(() => getIcon(iconName()));
}

/**
 * Get an icon directly by name (for use in templates or non-reactive contexts or to test if an icon exists)
 */
export function getIcon(name: IconName): LucideIcon {
  const icon = ICON_REGISTRY.get(name);
  if (!icon) {
    throw new Error(`Icon '${name}' not found in registry`);
  }
  return icon;
}
