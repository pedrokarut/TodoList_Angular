import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  Header],
  template: `<app-header /> 
               
               <main>
                <router-outlet />
              </main>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wishList');
}
