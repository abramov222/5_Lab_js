function getRandomDelay() {
    return Math.floor(Math.random() * 1000);
}

function readConfigPromise(name) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`(1) config from ${name} loaded`);
            resolve();
        }, getRandomDelay());
    });
}

function doQueryPromise(statement) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`(2) SQL query executed: ${statement}`);
            resolve();
        }, getRandomDelay());
    });
}

function httpGetPromise(url) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`(3) Page downloaded: ${url}`);
            resolve();
        }, getRandomDelay());
    });
}

function readFilePromise(path) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`(4) File read: ${path}`);
            resolve();
        }, getRandomDelay());
    });
}

function f1Promise(x) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(x * x), 100);
    });
}

function f2Promise(x) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(2 * x), 100);
    });
}

function f3Promise(x) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(-2), 100);
    });
}

function sumWithDelay(a, b) {
    return new Promise((resolve, reject) => {
        if (
            a === undefined ||
            b === undefined ||
            typeof a !== "number" ||
            typeof b !== "number"
        ) {
            reject("Ошибка: Аргументы должны быть числами");
            return;
        }

        let count = 0;

        let intervalId = setInterval(() => {
            a = a + b;
            count++;
            console.log(`Итерация ${count}: текущая сумма = ${a}`);

            if (count === 5) {
                clearInterval(intervalId);
                resolve(a);
            }
        }, 2000);
    });
}

async function runTask2() {
    await readConfigPromise("myConfig");
    await doQueryPromise("select * from cities");
    await httpGetPromise("http://google.com");
    await readFilePromise("README.md");
    console.log("It is done!");
}

async function runTask3() {
    let result1 = await f1Promise(3);
    console.log("Результат f1(3):", result1);

    let result2 = await f2Promise(3);
    let sum1 = result1 + result2;
    console.log("После прибавления f2(3):", sum1);

    let result3 = await f3Promise(3);
    let finalSum = sum1 + result3;
    console.log("После прибавления f3(3):", finalSum);
    console.log("Итоговый результат:", finalSum);
}

async function runTask4() {
    try {
        let okResult = await sumWithDelay(2, 3);
        console.log("Успешный результат:", okResult);
    } catch (error) {
        console.log("Ошибка:", error);
    }

    try {
        let badResult = await sumWithDelay(2, "test");
        console.log("Успешный результат:", badResult);
    } catch (error) {
        console.log("Ошибка:", error);
    }
}

runTask2();
runTask3();
runTask4();
