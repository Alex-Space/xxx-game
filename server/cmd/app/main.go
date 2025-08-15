package main

import (
	"log"
	"os"

	"xxx-game/internal/handler"
	"xxx-game/internal/middleware"
	"xxx-game/internal/service"

	"github.com/gin-gonic/gin"
)

func main() {
	// Получаем секретный ключ для JWT (в продакшене должен быть в переменных окружения)
	secretKey := os.Getenv("JWT_SECRET")
	if secretKey == "" {
		secretKey = "your-secret-key-change-in-production"
	}

	// Инициализируем сервисы
	jwtService := service.NewJWTService(secretKey)
	userService := service.NewUserService()

	// Инициализируем handlers
	authHandler := handler.NewAuthHandler(userService, jwtService)

	// Создаем Gin роутер
	r := gin.Default()

	// Публичные маршруты (без аутентификации)
	public := r.Group("/api")
	{
		public.POST("/register", authHandler.Register)
		public.POST("/login", authHandler.Login)
		public.GET("/hello", func(c *gin.Context) {
			c.JSON(200, gin.H{
				"message": "Hello Game - Public endpoint",
			})
		})
	}

	// Защищенные маршруты (требуют аутентификации)
	protected := r.Group("/api")
	protected.Use(middleware.AuthMiddleware(jwtService))
	{
		protected.GET("/profile", authHandler.Profile)
		protected.GET("/protected", func(c *gin.Context) {
			userID, _ := c.Get("user_id")
			username, _ := c.Get("username")
			c.JSON(200, gin.H{
				"message":  "Hello Game - Protected endpoint",
				"user_id":  userID,
				"username": username,
			})
		})
	}

	// Запускаем сервер
	log.Println("Server starting on :8080")
	if err := r.Run(":8080"); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
