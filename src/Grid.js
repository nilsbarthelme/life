import React from 'react';
import Tile from './Tile';
import './Grid.css';

function Grid({ state, onUserUpdate }) {
    const sizeY = state.length;
    const sizeX = sizeY !== 0 ? state[0].length : 0; 
    return (
        <div className="grid-container">
            {Array.from(Array(sizeY), (_, indexY) => {
                const row = Array.from(Array(sizeX), (_, indexX) => {
                    const isAlive = state[indexY] && state[indexY][indexX] ? true : false;
                    return (
                        <Tile 
                            key={`${indexY}_${indexX}`}
                            row={indexY}
                            col={indexX}
                            isAlive={isAlive}
                            onUserUpdate={onUserUpdate}
                        />
                    );
                });
                return (
                    <div key={indexY} className="grid-row">
                        {row}
                    </div>
                );
            })}
        </div>
    );
}

export default Grid; 