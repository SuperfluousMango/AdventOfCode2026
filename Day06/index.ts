import { inputData } from './data';

interface LightMap {
    corners: Set<number>;
    edges: Set<number>;
    inside: Set<number>;
    map: Map<number, number[]>;
}

console.log(`Puzzle A answer: ${puzzleA()}`);
console.log(`Puzzle B answer: ${puzzleB()}`);

function puzzleA() {
    const lightMap = splitInput(inputData),
        sideLen = (lightMap.edges.size / 4) + 2,
        targetDist = Math.floor(sideLen / 2),
        queue = Array.from(lightMap.edges.keys()),
        dists = new Map<number, number>(
            queue.map(key => [key, 0])
        );
    
    while (queue.length) {
        const light = queue.shift()!,
            newDist = dists.get(light)! + 1,
            conns = lightMap.map.get(light)!
                .filter(key => lightMap.inside.has(key));
        
        conns.forEach(conn => {
            const oldDist = dists.get(conn) ?? Number.MAX_SAFE_INTEGER;
            if (newDist < oldDist) {
                dists.set(conn, newDist)
                queue.push(conn);
            }
        });
    }

    const result = Array.from(dists.entries())
        .filter(([_key, dist]) => dist === targetDist);
    return result[0][0]; // First (only) array item, key is first in the tuple
}

function puzzleB() {
    const lightMap = splitInput(inputData),
        gridMap = new Map<number, string>(),
        adjCoords1 = { x: 47, y: 30 },
        adjCoords2 = { x: 29, y: 59 },
        adjCoords3 = { x: 56, y: 35 };
}

function splitInput(data: string): LightMap {
    const map = new Map<number, number[]>();

    data.split('\n')
        .forEach(line => {
            const [keyStr, connStr] = line.split('-');
            addConnection(map, keyStr, connStr);
        });
    
    const lightMap = {
        corners: new Set<number>(),
        edges: new Set<number>(),
        inside: new Set<number>(),
        map: map
    };

    Array.from(map.keys()).forEach(key => {
        switch (map.get(key)?.length) {
            case 2:
                lightMap.corners.add(key);
                break;
            case 3:
                lightMap.edges.add(key);
                break;
            case 4:
                lightMap.inside.add(key);
                break;
        }
    });

    return lightMap;
}

function addConnection(map: Map<number, number[]>, keyStr: string, connStr: string): void {
    const key = Number(keyStr),
        conns = connStr.split(',').map(Number);
    
    conns.forEach(conn => {
        const kArr = map.get(key) ?? [];
        kArr.push(conn);
        map.set(key, kArr); 

        const cArr = map.get(conn) ?? [];
        cArr.push(key);
        map.set(conn, cArr);
    });
}
