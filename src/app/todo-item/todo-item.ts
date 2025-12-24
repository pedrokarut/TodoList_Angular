import { Component, input, output } from '@angular/core';
import { TodoType } from '../model/todo.type';
import { HighlightCompletedTodo } from '../directives/highlight-completed-todo';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-todo-item',
  imports: [HighlightCompletedTodo, UpperCasePipe],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  item = input.required<TodoType>();
  itemToggled = output<TodoType>();

  todoClicked(){
    this.itemToggled.emit(this.item());
  }
}
