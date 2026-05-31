import { Component, signal } from '@angular/core';
import { Customers } from './components/customers/customers';

@Component({
  selector: 'app-root',
  imports: [Customers],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('productos-app');
}
