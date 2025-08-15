# JWT Authentication API

## Описание
Простая реализация JWT-авторизации для Go сервера с использованием Gin framework.

## Установка зависимостей
```bash
go mod tidy
```

## Запуск сервера
```bash
# Обычный запуск
go run ./cmd/app

# С авто-перезапуском (Air)
air -c .air.toml

# Через Task
task dev
```

## API Endpoints

### Публичные (без аутентификации)

#### Регистрация
```bash
POST /api/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

#### Вход
```bash
POST /api/login
Content-Type: application/json

{
  "username": "demo",
  "password": "password"
}
```

#### Публичный endpoint
```bash
GET /api/hello
```

### Защищенные (требуют JWT токен)

#### Профиль пользователя
```bash
GET /api/profile
Authorization: Bearer <your-jwt-token>
```

#### Защищенный endpoint
```bash
GET /api/protected
Authorization: Bearer <your-jwt-token>
```

## Демо-пользователь
Для тестирования доступен демо-пользователь:
- **Username**: `demo`
- **Password**: `password`

## Структура проекта
```
server/
├── cmd/app/main.go          # Точка входа
├── internal/
│   ├── models/              # Модели данных
│   ├── service/             # Бизнес-логика
│   ├── handler/             # HTTP handlers
│   └── middleware/          # Middleware (JWT auth)
└── go.mod                   # Зависимости
```

## Безопасность
- **JWT_SECRET**: Установите переменную окружения для продакшена
- **Пароли**: Хешируются с помощью bcrypt
- **Токены**: Действительны 24 часа

## Следующие шаги
1. Добавить базу данных (PostgreSQL/MySQL)
2. Реализовать refresh токены
3. Добавить валидацию email
4. Реализовать восстановление пароля
5. Добавить rate limiting 