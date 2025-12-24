import { inject, Injectable } from '@angular/core';
import { TodoType } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Todos {
  http = inject(HttpClient); // lá na classe config importamos o módulo httpcliente e usamos aqui 
  
  /*
  todoItems: Array<TodoType> = [{
    title: 'compras',
    id: 0,
    userId:1,
    completed:false
    }
  ]*/ //array de todo items

  getTodosFromApi(){
    //método criado pra consumir a api e trazer os dados
    const url = `https://jsonplaceholder.typicode.com/todos`;
    return this.http.get<Array<TodoType>>(url);
  }
}
