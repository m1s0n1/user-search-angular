import { Component, OnInit } from '@angular/core'; // Component и жизненный цикл OnInit
import { CommonModule } from '@angular/common'; // Для ngIf, ngFor
import { FormsModule } from '@angular/forms'; // Для ngModel
import { UserService } from '../../services/user'; // Наш сервис
import { User } from '../../models/user'; // Тип User

@Component({
  selector: 'app-users', // Название компонента в HTML
  standalone: true, // Компонент standalone
  imports: [CommonModule, FormsModule], // Модули, которые нужны в шаблоне
  templateUrl: './users.html', // HTML-файл
  styleUrl: './users.css', // CSS-файл
})
export class Users implements OnInit {
  // Класс компонента

  users: User[] = []; // Все пользователи
  filteredUsers: User[] = []; // Отфильтрованные пользователи
  searchText = ''; // Текст из input
  loading = false; // Показывает загрузку
  error = ''; // Текст ошибки

  constructor(private userService: UserService) {} // Подключаем сервис

  ngOnInit(): void {
    // Метод запускается при открытии компонента
    this.loadUsers(); // Загружаем пользователей
  }

  loadUsers(): void {
    // Метод загрузки пользователей
    this.loading = true; // Включаем загрузку
    this.error = ''; // Очищаем старую ошибку

    this.userService.getUsers().subscribe({
      // Подписываемся на Observable
      next: (data) => {
        // Если запрос успешный
        this.users = data; // Сохраняем всех пользователей
        this.filteredUsers = data; // Сначала показываем всех
        this.loading = false; // Выключаем загрузку
      },
      error: () => {
        // Если запрос упал
        this.error = 'Не удалось загрузить пользователей'; // Пишем ошибку
        this.loading = false; // Выключаем загрузку
      },
    });
  }

  searchUsers(): void {
    // Метод поиска
    const text = this.searchText.toLowerCase().trim(); // Приводим текст к нижнему регистру

    this.filteredUsers = this.users.filter(
      (
        user, // Фильтруем массив
      ) =>
        user.name.toLowerCase().includes(text) || // Ищем по имени
        user.email.toLowerCase().includes(text), // Или по email
    );
  }
}
