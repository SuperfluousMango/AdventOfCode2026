import { inputData } from './data';

interface Scenario {
    seed: string;
    start: number;
    length: number;
}

console.log(`Puzzle A answer: ${puzzleA()}`);
console.log(`Puzzle B answer: ${puzzleB()}`);

function puzzleA() {
    const scenario = splitInput(inputData);
    let str = scenario.seed,
        cnt = 1;
    
    while (str.length < scenario.start + scenario.length) {
        str += str.substr(cnt - 1, cnt).split('').reverse().join('');
        cnt++;
    }

    return str.substr(scenario.start - 1, scenario.length);
}

function puzzleB() {
    const scenario = splitInput(inputData),
        extraPainInTheAss = 100_000_000_000_000,
        finalStart = scenario.start + extraPainInTheAss,
        regex = new RegExp(scenario.seed, 'g');
    let str = scenario.seed,
        cnt = 1,
        repeatCheck: number;
    
    while (str.length < finalStart + scenario.length) {
        str += str.substr(cnt - 1, cnt).split('').reverse().join('');
        cnt++;

        repeatCheck = str.lastIndexOf(str.substring(0, 500));

        if (str.substring(0, str.length / 2) === str.substring(str.length / 2)) {
            break;
        }

        if (repeatCheck > 0) {
            const testEnd = str.substring(repeatCheck),
                testStart = str.substring(0, testEnd.length);
            if (testEnd === testStart) {
                break;
            }
        }
    }

    return str.substr(scenario.start - 1, scenario.length);
}

function splitInput(data: string): Scenario {
    const lines = data.split('\n');
    return {
        seed: lines[0].split(': ')[1],
        start: Number(lines[1].split(': ')[1]),
        length: Number(lines[2].split(': ')[1])
    };
}
