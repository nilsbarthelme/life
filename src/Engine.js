function calculateNextGeneration(currentGeneration) {
    var result = currentGeneration.map(function (arr) {
        return arr.slice();
    });
    currentGeneration.forEach((arrY, indexY) => {
        arrY.forEach((_, indexX) => {
            var numNeigh = getNumNeighbours(currentGeneration, indexX, indexY)
            var newState = getStateFromNeighbours(currentGeneration[indexY][indexX], numNeigh)
            result[indexY][indexX] = newState
        })
    })
    return result;
}

function getNumNeighbours(cells, posX, posY) {
    var result = 0
    result += getCell(cells, posX - 1, posY - 1)
    result += getCell(cells, posX, posY - 1)
    result += getCell(cells, posX + 1, posY - 1)
    result += getCell(cells, posX - 1, posY)
    result += getCell(cells, posX + 1, posY)
    result += getCell(cells, posX - 1, posY + 1)
    result += getCell(cells, posX, posY + 1)
    result += getCell(cells, posX + 1, posY + 1)
    return result
}

function getCell(cells, posX, posY) {
    // if pos is out of bounds   
    if (posY < 0 || posY >= cells.length) return 0;
    if (posX < 0 || posX >= cells[posY].length) return 0;
    return cells[posY][posX] | 0
}

function getStateFromNeighbours(currentState, numNeighbours) {

    if (currentState === 1) {
        if (numNeighbours < 2 || numNeighbours > 3) {
            return 0
        }
        return 1
    }
    if (numNeighbours === 3) {
        return 1
    }
    return 0
}

export default calculateNextGeneration;