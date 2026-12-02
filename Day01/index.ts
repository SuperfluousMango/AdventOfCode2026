import { inputData } from './data';

console.log(`Puzzle A answer: ${puzzleA()}`);
console.log(`Puzzle B answer: ${puzzleB()}`);

function puzzleA() {
    const data = splitInput(inputData),
        counts = Array.from(data.entries())
            .sort((a, b) => b[1] - a[1]); // descending order, so b - a

    return counts[0][0] * counts[1][0] * counts[2][0];
}

function puzzleB() {
    const data = splitInput(inputData),
        counts = Array.from(data.entries())
            .sort((a, b) => a[1] - b[1]); // ascending order, so b - a

    return counts[0][0] * counts[1][0] * counts[2][0];
}

function splitInput(data: string, mapLiteralNumbers = false): Map<number, number> {
    const result = new Map<number, number>();
    
    data.split('\n')
        .map(Number)
        .forEach(n => {
            const cnt = result.get(n) ?? 0;
            result.set(n, cnt + 1);
        });

    return result;
}
