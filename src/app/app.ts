import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';

@Component({
  imports: [ RouterOutlet,Header  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  changeDetection:ChangeDetectionStrategy.Eager
})
export class App {
  protected readonly title = signal('Chaitanya Sutar');
}
