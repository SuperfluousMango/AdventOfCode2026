import { inputData } from './data';

interface Instructions {
    coords: [number, number];
    references: string[];
    instruction: string;
}

console.log(`Puzzle A answer: ${puzzleA()}`);
console.log(`Puzzle B answer: ${puzzleB()}`);

function puzzleA() {
    const instructions = splitInput(inputData),
        result = completeMap(instructions, 'SHOVEL');

    return result.coords.join(',');
}

function puzzleB() {
    const instructions = splitInput(inputData),
        result = completeMap(instructions, 'X');
        
    return result.coords.join(',');
}

function splitInput(data: string): Map<string, Instructions> {
    const map = new Map<string, Instructions>(),
        coordRegex = /([+-]?\d+),([+-]?\d+)/,
        fromRegex = /from (\w+)/,
        betweenRegex = /between (\w+) and (\w+)/;

    data.split('\n')
        .forEach(line => {
            const key = line.split(' ')[0],
                coordMatch = coordRegex.exec(line),
                fromMatch = fromRegex.exec(line),
                betweenMatch = betweenRegex.exec(line),
                result: Instructions = {} as Instructions;

            if (coordMatch) {
                result.coords = [ Number(coordMatch[1]), Number(coordMatch[2]) ];
            }

            if (fromMatch) {
                result.instruction = 'from';
                result.references = [ fromMatch[1] ];
            } else if (betweenMatch) {
                result.instruction = 'between';
                result.references = [ betweenMatch[1], betweenMatch[2] ];
            } else {
                result.instruction = 'at';
            }

            map.set(key, result);
        });
    
    return map;
}

function completeMap(instructions: Map<string, Instructions>, initialKey: string): Instructions {
    const completedMap = new Map<string, Instructions>(),
        queue = [initialKey];

    while (queue.length) {
        const key = queue.shift()!,
            instr = instructions.get(key)!;
        
        if (completedMap.has(key)) continue;

        if (instr.references && !instr.references.every(r => completedMap.has(r))) {
            queue.push(...instr.references, key);
            continue;
        }

        switch (instr.instruction) {
            case 'at':
                completedMap.set(key, instr);
                break;
            case 'from':
                const refCoords = completedMap.get(instr.references[0])!.coords;
                completedMap.set(key, {
                    instruction: instr.instruction,
                    references: instr.references,
                    coords: [ refCoords[0] + instr.coords[0], refCoords[1] + instr.coords[1] ]
                });
                break;
            case 'between':
                const refCoords1 = completedMap.get(instr.references[0])!.coords,
                    refCoords2 = completedMap.get(instr.references[1])!.coords;
                completedMap.set(key, {
                    instruction: instr.instruction,
                    references: instr.references,
                    coords: [ (refCoords1[0] + refCoords2[0]) / 2, (refCoords1[1] + refCoords2[1]) / 2 ]
                });
                break;
        }
    }

    return completedMap.get(initialKey)!;
}
