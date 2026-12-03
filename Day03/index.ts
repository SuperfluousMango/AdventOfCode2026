import { inputData } from './data';

console.log(`Puzzle A answer: ${puzzleA()}`);
console.log(`Puzzle B answer: ${puzzleB()}`);

function puzzleA() {
    const trees = splitInput(inputData);
    return getAlignedSquareCount(trees);
}

function puzzleB() {
    const trees = splitInput(inputData);
    let squareCnt = getAlignedSquareCount(trees); // get the standard case squares

    // now calculate the rotated squares
    for (let topY = 0; topY < trees.length - 1; topY++) {
        const row = trees[topY];
        for (let topXIdx = 0; topXIdx < row.length; topXIdx++) {
            const topX = row[topXIdx];

            // We have our top corner. Now let's look for potential right corners
            // This means they need to be in a lower row and a column (not index!) which is higher than our current column
            for (let rightY = topY + 1; rightY < trees.length - 1; rightY++) {
                const rightRow = trees[rightY];
                for (let rightXIdx = 0; rightXIdx < rightRow.length; rightXIdx++) {
                    const rightX = rightRow[rightXIdx];
                    if (rightX <= topX) continue;

                    const xDist = rightX - topX,
                        yDist = rightY - topY,
                        leftRow = trees[topY + xDist],
                        bottomRow = trees[topY + xDist + yDist];
                    if (!leftRow || !bottomRow) continue;
                    if (!leftRow.includes(topX - yDist) || !bottomRow.includes(rightX - yDist)) continue;

                    squareCnt++;
                }
            }
        }
    }
    
    return squareCnt;
}

function splitInput(data: string): number[][] {
    return data.split('\n')
        .map(row => {
            const arr: number[] = [];
            do {
                const idx = row.indexOf('#', (arr[arr.length - 1] ?? -1) + 1);
                if (idx === -1) break;
                arr.push(idx);
            } while (true);
            return arr;
        });
}

function getAlignedSquareCount(trees: number[][]): number {
    let squareCnt = 0;

    trees.forEach((row, yPos) => {
        for (let i = 0; i < row.length - 1; i++) {
            const leftEdge = row[i];
            for (let ii = i + 1; ii < row.length; ii++) {
                const rightEdge = row[ii],
                    size = rightEdge - leftEdge,
                    bottomRow = trees[yPos + size];
                if (!bottomRow || !bottomRow.includes(leftEdge) || !bottomRow.includes(rightEdge)) continue;

                squareCnt++;
            }
        }
    });

    return squareCnt;
}
