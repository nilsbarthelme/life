import { useState, useEffect, useCallback } from "react";
import Grid from "./Grid";
import calculateNextGeneration from "./Engine";

const GRID_SIZE = 30;
const FRAMES_PER_GENERATION = 80;

function createInitialGrid(size) {
    return Array(size).fill(null).map(() => Array(size).fill(0));
}

function Game() {
    const [state, setState] = useState(() => createInitialGrid(GRID_SIZE));
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        let frameId;
        let frameCounter = 0;

        const animate = () => {
            if (!paused) {
                frameCounter++;
                if (frameCounter >= FRAMES_PER_GENERATION) {
                    frameCounter = 0;
                    setState(currentState => calculateNextGeneration(currentState));
                }
            }
            
            frameId = requestAnimationFrame(animate);
        };

        frameId = requestAnimationFrame(animate);
        
        return () => cancelAnimationFrame(frameId);
    }, [paused]);

    useEffect(() => {
        const handleKeyPress = (event) => {
            if (event.code === 'Space') {
                event.preventDefault();
                setPaused(prev => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, []);

    const onUserUpdate = useCallback((posY, posX, isChecked) => {
        setState(currentState => {
            const newState = currentState.map(row => [...row]);
            newState[posY][posX] = isChecked ? 0 : 1;
            return newState;
        });
    }, []);

    return (<div>
        <Grid state={state} onUserUpdate={onUserUpdate} />
        <div>{paused ? 'Paused' : 'Running'}</div>
    </div>
    )
}

export default Game