const delay = (ms) => new Promise(res => setTimeout(res, ms * 100));

async function processCandidate(candidate) {
    let [name, prep1, def1, prep2, def2] = candidate;

    console.log(name + " started the 1 task.");
    await delay(prep1);
    console.log(name + " moved on to the defense of the 1 task.");
    await delay(def1);
    console.log(name + " completed the 1 task.");

    console.log(name + " is resting.");
    await delay(5);

    console.log(name + " started the 2 task.");
    await delay(prep2);
    console.log(name + " moved on to the defense of the 2 task.");
    await delay(def2);
    console.log(name + " completed the 2 task.");
}

function interviews(candidates) {
    candidates.forEach(candidate => processCandidate(candidate));
}

const data = [
    ["Ivan", 5, 2, 7, 2],
    ["John", 3, 4, 5, 1],
    ["Sophia", 4, 2, 5, 1]
];

interviews(data);
