package models

type CellEvent struct {
	ID        uint   `gorm:"primaryKey"`
	MapCellID uint   `gorm:"index;not null"`
	EventType string `gorm:"not null"` // fight, quest, treasure
	Data      JSONB  `gorm:"type:jsonb;default:'{}'::jsonb"`
}
