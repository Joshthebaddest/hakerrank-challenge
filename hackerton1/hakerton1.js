const players = ['beck', 'romeo'];

const TOTAL_DISTANCE = 6000;
const TOTAL_CHECKPOINTS = 1001;
const UNIT_MOVE = 1;
const MAX_STEPS = 1000;
const FINISH_LINE = TOTAL_CHECKPOINTS;

const getRomeoProgress = () => ((UNIT_MOVE / TOTAL_DISTANCE) * TOTAL_CHECKPOINTS) + 1;
const getBeckProgress = () => ((2 * UNIT_MOVE / TOTAL_DISTANCE) * TOTAL_CHECKPOINTS) + 1;

function startRace(beckStart = 0, romeoStart = 0) {
    if (beckStart <= 0 || romeoStart <= beckStart) {
        throw new Error("Invalid input: Beck's start must be > 0 and Romeo must start ahead of Beck.");
    }

    let beckProgress = beckStart;
    let romeoProgress = romeoStart;

    for (let step = 0; step < MAX_STEPS; step++) {
        if (beckProgress >= FINISH_LINE || romeoProgress >= FINISH_LINE) {
            if (beckProgress >= FINISH_LINE && romeoProgress >= FINISH_LINE) return 0; 
            if (beckProgress >= FINISH_LINE) return 1; 
            return 2; 
        }

        romeoProgress += getRomeoProgress();
        beckProgress += getBeckProgress();
    }

    throw new Error("Race simulation exceeded max steps without a result.");
}


function findWinner(beckStart, romeoStart) {
    try {
        const result = startRace(beckStart, romeoStart);
        if (result === 0) {
            console.log("Draw");
        } else {
            console.log(players[result - 1]);
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

function findMinimumRomeoCheckpoint(beckStart) {
    if (beckStart <= 0 || beckStart >= TOTAL_CHECKPOINTS) {
        console.error("Invalid input: Beck's start must be > 0 and < total checkpoints.");
        return;
    }

    for (let romeoStart = beckStart + 1; romeoStart < TOTAL_CHECKPOINTS; romeoStart++) {
        try {
            const winner = startRace(beckStart, romeoStart);
            if (winner === 2) {
                console.log(`Minimum checkpoint J where Romeo wins: ${romeoStart}`);
                return;
            }
        } catch (e) {
            continue;
        }
    }

    console.log('Minimum checkpoint J: unavailable (Romeo cannot win from any position)');
}


findWinner(100, 214); 
findMinimumRomeoCheckpoint(100); 
