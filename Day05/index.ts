import { inputData } from './data';

console.log(`Puzzle A answer: ${puzzleA()}`);
console.log(`Puzzle B answer: ${puzzleB()}`);

function puzzleA() {
    const data = splitInput(inputData),
        values = new Set([0]);
    
    for (let i = 0; i < data.length; i++) {
        const step1Val = processButton(data[i], 0);
        values.add(step1Val);

        for (let j = 0; j < data.length; j++) {
            const step2Val = processButton(data[j], step1Val);
            values.add(step2Val);

            for (let m = 0; m < data.length; m++) {
                const step3Val = processButton(data[m], step2Val);
                values.add(step3Val);
            }
        }
    }

    return Array.from(values.values())
        .reduce((acc, val) => acc + val, 0);
}

function puzzleB() {
    const buttons = splitInput(inputData),
        values = new Set([0]),
        queue: [number, string][] = buttons.map(button => [0, button]);
    
    while (queue.length) {
        const [oldVal, button] = queue.shift()!,
            newVal = processButton(button, oldVal),
            actualVal = newVal > 9999 ? oldVal : newVal;

        if (values.has(actualVal)) continue;

        values.add(actualVal);
        buttons.forEach(button => queue.push([actualVal, button]));
    }

    return Array.from(values.values())
        .reduce((acc, val) => acc + val, 0);
}

function splitInput(data: string): string[] {
    return data.split(' ')
        .map(val => val.replace('[', '').replace(']', ''));
}

function processButton(button: string, val: number): number {
    if (button[0] === '*') {
        return val * Number(button.substring(1, 999));
    } else if (button[0] === '/') {
        return Math.floor(val / Number(button.substring(1, 999)));
    } else if (button === 'bksp') {
        const tmp = val.toString();
        return Number(tmp.substring(0, tmp.length - 1));
    } else if (button === 'oct') {
        return Number(val.toString(8));
    } else if (button.includes('->')) {
        const [before, after] = button.split('->'),
            reg = new RegExp(before, 'g');
        return Number(val.toString().replace(reg, after));
    } else {
        return val * 10 ** button.length + Number(button);
    }
}
