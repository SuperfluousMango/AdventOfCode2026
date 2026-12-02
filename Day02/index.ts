import { inputData } from './data';

type Stops = 'r'|'o'|'y'|'g'|'b'|'v';

const stops = {
        r: 0,
        o: 1,
        y: 2,
        g: 3,
        b: 4,
        v: 5,
    };

console.log(`Puzzle A answer: ${puzzleA()}`);
console.log(`Puzzle B answer: ${puzzleB()}`);

function puzzleA() {
    const program = splitInput(inputData);
    let curStop = stops.r,
        totalDist = 0;
    
    program.forEach((next) => {
        const nextStop = stops[next],
            dist = nextStop > curStop
                ? nextStop - curStop
                : 6 + (nextStop - curStop);
        totalDist += dist;
        curStop = nextStop;
    });

    return totalDist;
}

function puzzleB() {
    const program = splitInput(inputData),
        map = new Map<Stops, number>();
    program.forEach(next => {
        const cnt = map.get(next) ?? 0;
        map.set(next, cnt + 1);
    });

    const keys: Stops[] = ['r', 'o', 'y', 'g', 'b', 'v'];
    let totalDist = 0,
        lastKey: Stops = 'r';
    for (let i = 6; i > 0; i--) {
        const key = keys[i % 6];
        if (!map.has(key)) continue;

        totalDist += (map.get(key)! * 6);
        if (lastKey !== key) {
            let distAdj = stops[lastKey] === 0
                ? 6 - stops[key]
                : stops[lastKey] - stops[key];
            totalDist -= distAdj;
        }
        lastKey = key;
    }

    return totalDist;
}

function splitInput(data: string): Stops[] {
    return data.split('') as Stops[];
}
