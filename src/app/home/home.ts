import { Component, signal } from '@angular/core';
import { Greeting } from '../greeting/greeting';
import { Counter } from '../counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greeting, Counter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  message = signal('Hello');

  keyUpHandler(event : KeyboardEvent){
    console.log(`tecla ${event.key} pressionada`);
  }
}
