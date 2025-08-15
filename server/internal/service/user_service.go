package service

import (
	"errors"

	"xxx-game/internal/models"

	"golang.org/x/crypto/bcrypt"
)

type UserService struct {
	// Здесь будет репозиторий для работы с БД
	// userRepo repository.UserRepository
}

func NewUserService() *UserService {
	return &UserService{}
}

// RegisterUser регистрирует нового пользователя
func (s *UserService) RegisterUser(req *models.RegisterRequest) (*models.User, error) {
	// Проверка, что пользователь не существует
	// user, err := s.userRepo.FindByUsername(req.Username)
	// if err == nil && user != nil {
	//     return nil, errors.New("username already exists")
	// }

	// Хеширование пароля
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	user := &models.User{
		Username: req.Username,
		Email:    req.Email,
		Password: string(hashedPassword),
	}

	// Сохранение в БД
	// err = s.userRepo.Create(user)
	// if err != nil {
	//     return nil, err
	// }

	return user, nil
}

// AuthenticateUser аутентифицирует пользователя
func (s *UserService) AuthenticateUser(req *models.LoginRequest) (*models.User, error) {
	// Получение пользователя из БД
	// user, err := s.userRepo.FindByUsername(req.Username)
	// if err != nil || user == nil {
	//     return nil, errors.New("invalid credentials")
	// }

	// Временный пользователь для демонстрации
	user := &models.User{
		ID:       1,
		Username: "demo",
		Email:    "demo@example.com",
		Password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
	}

	// Проверка пароля
	err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(req.Password))
	if err != nil {
		return nil, errors.New("invalid credentials")
	}

	return user, nil
}
