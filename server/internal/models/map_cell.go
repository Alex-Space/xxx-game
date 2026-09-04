package models

type MapCell struct {
	ID    uint   `gorm:"primaryKey"`
	MapID uint   `gorm:"index;not null"`
	X     int    `gorm:"not null"`
	Y     int    `gorm:"not null"`
	Type  string `gorm:"not null"` // road, shop, house, tree
	Data  JSONB  `gorm:"type:jsonb;default:'{}'::jsonb"`
}
