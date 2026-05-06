import { ApplicationConfig } from '@angular/core'; // Импорт типа конфигурации приложения
import { provideRouter } from '@angular/router'; // Подключение роутов
import { provideHttpClient } from '@angular/common/http'; // Подключение HTTP-запросов

import { routes } from './app.routes'; // Импорт наших маршрутов

export const appConfig: ApplicationConfig = { // Главная конфигурация приложения
  providers: [
    provideRouter(routes), // Включаем routing
    provideHttpClient() // Включаем возможность делать API-запросы
  ]
};