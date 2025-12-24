import { Component, inject, OnInit, signal } from '@angular/core';
import { Todos } from '../services/todos.service'
import { TodoType } from '../model/todo.type'
import { catchError } from 'rxjs';
import { TodoItem } from '../todo-item/todo-item';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos-pipe';

@Component({
  selector: 'app-todo',
  imports: [TodoItem, FormsModule, FilterTodosPipe],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit{
  todoService = inject(Todos);  //todo service
  todoItems = signal<Array<TodoType>>([]);
  searchTerm = signal('');

  ngOnInit(): void {
    this.todoService.getTodosFromApi().pipe(
      catchError((err) => {
        console.log(err);  //fazendo um try catch na lambda
        throw err;
      })
    ).subscribe((todosApi) => {
      this.todoItems.set(todosApi);
    });
    //console.log(this.todoService.todoItems);
    //this.todoItems.set(this.todoService.todoItems);
    //aqui estamos setando o valor do array com tidoitems classe
  }

   updateTodoItem(x: TodoType){
      this.todoItems.update((todos) => {
        return todos.map(t => {
          if(t.id == x.id){
            return {
              ...t,
              completed: !t.completed,
            };
          }
          return t;
        })
      });
    }
}
