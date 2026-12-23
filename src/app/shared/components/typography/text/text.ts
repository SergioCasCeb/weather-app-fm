import { booleanAttribute, Component, computed, input } from '@angular/core';
import { TextColor, TextSize, TextWeight } from './text-config';

@Component({
  selector: 'app-text',
  imports: [],
  templateUrl: './text.html',
  styleUrl: './text.scss',
})
export class TextComponent {
  /**
   * The text to be displayed in the text component.
   */
  public readonly text = input<string | undefined>(undefined);
  /**
   * The size of the text. (xs, sm, md, lg, xl, 2xl, 3xl, 4xl)
   */
  public readonly size = input<TextSize>();
  /**
   * The weight of the text. (thin, light, normal, medium, semibold, bold, extrabold, black)
   */
  public readonly weight = input<TextWeight>();
  /**
   * The color of the text. (default, muted, header, value, highlight, description, error, warning, primary)
   */
  public readonly color = input<TextColor>();
  /**
   * Whether the text should wrap around or not.
   */
  public readonly multilines = input(false, { transform: booleanAttribute });
  /**
   * Whether the text should break words to better use the available space.
   */
  public readonly breakWords = input(false, { transform: booleanAttribute });
  /**
   * Whether the text should be italic or not.
   */
  public readonly italic = input(false, { transform: booleanAttribute });

  /**
   * Computed class names for the text component.
   * @protected
   */
  protected readonly classNames = computed(() => {
    let classNames = 'text ';
    if (this.size()) {
      classNames += 'text--' + this.size() + ' ';
    }
    if (this.weight()) {
      classNames += 'text--' + this.weight() + ' ';
    }
    if (this.color()) {
      classNames += 'text--' + this.color() + ' ';
    }
    return classNames;
  });
}
