'use client'
import Image from 'next/image';
import { useState } from 'react';
import styles from './CityMap.module.css';

const TILE_SIZE = 64; // px

const cityMap = [
    ['house', 'house', 'tree', 'tree'],
    ['shop', 'road', 'road', 'tree'],
    ['road', 'road', 'castle', 'tree'],
    ['tree', 'tree', 'road', 'road'],
];

const tileSprites: Record<string, string> = {
    house: '/tiles/house.png',
    shop: '/tiles/shop.jpg',
    tree: '/tiles/tree.png',
    road: '/tiles/road.jpg',
    castle: '/tiles/castle.jpg',
};

export default function CityMap() {
    const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });

    const movePlayer = (dx: number, dy: number) => {
        const newX = playerPos.x + dx;
        const newY = playerPos.y + dy;
        if (newY >= 0 && newY < cityMap.length && newX >= 0 && newX < cityMap[0].length) {
            setPlayerPos({ x: newX, y: newY });
        }
    };

    return (
        <div>
            <div
                className="grid"
                style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${cityMap[0].length}, ${TILE_SIZE}px)`,
                    gridTemplateRows: `repeat(${cityMap.length}, ${TILE_SIZE}px)`,
                }}
            >
                {cityMap.map((row, y) =>
                    row.map((cell, x) => (
                        <div key={`${x}-${y}`} className={styles.cell}>
                            <Image src={tileSprites[cell]} alt={cell} width={32} height={32} />
                            {playerPos.x === x && playerPos.y === y && (
                                <Image
                                    src="/tiles/player.png"
                                    alt="player"
                                    className={styles.player}
                                    width={32}
                                    height={32}
                                />
                            )}
                        </div>
                    )),
                )}
            </div>

            {/* Кнопки управления */}
            <div className="flex gap-2 mt-4">
                <button onClick={() => movePlayer(0, -1)}>⬆️</button>
                <button onClick={() => movePlayer(-1, 0)}>⬅️</button>
                <button onClick={() => movePlayer(1, 0)}>➡️</button>
                <button onClick={() => movePlayer(0, 1)}>⬇️</button>
            </div>
        </div>
    );
}
