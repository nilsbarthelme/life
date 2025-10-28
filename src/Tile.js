import React from 'react';
import './Tile.css';

function Tile({ row, col, isAlive, onUserUpdate }) {
    return (
        <div 
            className={`tile ${isAlive ? 'alive' : 'dead'}`}
            onMouseDown={() => onUserUpdate(row, col, isAlive)}
        />
    );
}

export default Tile;
