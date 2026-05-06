import { Injectable } from '@angular/core'; // Декоратор для сервиса
import { HttpClient } from '@angular/common/http'; // Для HTTP-запросов
import { Observable } from 'rxjs'; // Тип для асинхронных данных
import { User } from '../models/user'; // Импорт интерфейса User

@Injectable({
  providedIn: 'root', // Сервис доступен во всём приложении
})
export class UserService {
  // Класс сервиса

  private apiUrl = 'https://jsonplaceholder.typicode.com/users'; // URL API

  constructor(private http: HttpClient) {} // Внедряем HttpClient

  getUsers(): Observable<User[]> {
    // Метод возвращает массив пользователей
    return this.http.get<User[]>(this.apiUrl); // GET-запрос к API
  }
}
