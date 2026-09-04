package models

type Map struct {
	ID     uint      `gorm:"primaryKey"`
	Name   string    `gorm:"not null"`
	Width  int       `gorm:"not null"`
	Height int       `gorm:"not null"`
	Cells  []MapCell `gorm:"foreignKey:MapID"`
}
