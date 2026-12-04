import { inputData } from './data';

console.log(`Puzzle A answer: ${puzzleA()}`);
console.log(`Puzzle B answer: ${puzzleB()}`);

function puzzleA() {
    const data = splitInput(inputData);
    return data.map(findInstructionLength)
        .reduce((acc, val) => acc + val, 0);
}

function puzzleB() {
    const data = splitInput(inputData)
        .join('');

    return findInstructionLength(data);
}

function splitInput(data: string): string[] {
    return data.split('\n');
}

function findInstructionLength(row: string) {
    let len: number;

    for (len = 1; len < row.length; len++) {
        let valid = true,
            chars = row.substring(0, len).split('');

        for (let i = len; i < row.length; i++) {
            const origPos = i % len;
            if (chars[origPos] === '?' && row[i] !== '?') {
                chars[origPos] = row[i];
            }
            if (row[i] !== '?' && row[i] !== chars[origPos]) {
                valid = false;
                break;
            }
        }

        if (valid) break;
    }

    return len;
}
