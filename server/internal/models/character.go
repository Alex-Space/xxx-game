package models

import (
	"time"
)

type Character struct {
	ID           uint   `gorm:"primaryKey"`
	UserID       uint   `gorm:"not null;index"`
	Name         string `gorm:"not null"`
	Level        int    `gorm:"default:1"`
	Exp          int    `gorm:"default:0"`
	Strength     int    `gorm:"default:1"`
	Agility      int    `gorm:"default:1"`
	Endurance    int    `gorm:"default:1"`
	Intelligence int    `gorm:"default:1"`
	Gold         int    `gorm:"default:0"`
	CreatedAt    time.Time

	Position CharacterPosition `gorm:"constraint:OnUpdate:CASCADE,OnDelete:CASCADE;foreignKey:CharacterID"`
}
