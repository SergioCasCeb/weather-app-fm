import { Component, input } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { toIcon } from './icons-manager';
import { IconName, IconSize, IconWeight } from './icons-config';

@Component({
  selector: 'app-icon',
  imports: [LucideDynamicIcon],
  templateUrl: './icons.html',
  styleUrl: 'icons.scss',
})
export class IconComponent {
  /**
   * The name of the icon to be displayed.
   */
  public readonly iconName = input.required<IconName>();
  /**
   * The size of the icon to be displayed.
   */
  public readonly iconSize = input<IconSize>('sm');
  /**
   * The weight of the icon to be displayed.
   */
  public readonly iconWeight = input<IconWeight>('regular');

  protected readonly icon = toIcon(this.iconName);
}
