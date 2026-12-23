import { Component } from '@angular/core';
import { IconComponent, TextComponent } from '../../../../shared/components/typography';

@Component({
  selector: 'app-home-view',
  imports: [IconComponent, TextComponent],
  templateUrl: './home-view.html',
  styleUrl: './home-view.scss',
})
export class HomeView {}
