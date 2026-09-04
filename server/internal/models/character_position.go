package models

import (
	"gorm.io/gorm"
	"time"
)

type CharacterPosition struct {
	CharacterID uint `gorm:"primaryKey"`
	MapID       uint `gorm:"index"`
	X           int  `gorm:"not null"`
	Y           int  `gorm:"not null"`
	UpdatedAt   time.Time
}
