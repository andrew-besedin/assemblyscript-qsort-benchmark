import { qsort, garbageCollect } from "./build/release.js";

const numbersJson = await fetch('numbers.json').then(res => res.text());


async function getAverageTime(repeatTimes) {

    // Warmup
    const numbersArr = JSON.parse(numbersJson);
    const numbers = new Int32Array(numbersArr);
    qsort(numbers);


    const measures = [];
    for (let i = 0; i < repeatTimes; i++) {
        const numbersArr = JSON.parse(numbersJson);
        const numbers = new Int32Array(numbersArr);
        const start = performance.now();
        qsort(numbers);
        const end = performance.now();
        measures.push(end - start);
        await new Promise(res => setTimeout(res, 0));
        garbageCollect();
    }

    measures.sort((a, b) => a - b);

    return measures.at(Math.floor(measures.length / 2));
}

try {
    document.getElementById('result').innerText = (`Speed: ${await getAverageTime(10)} ms`);
} catch (err) {
    document.getElementById('result').innerText = (`Error. Go to console to get err msg.`);
    throw err;
}