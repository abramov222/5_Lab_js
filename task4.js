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

sumWithDelay(2, 3)
    .then((result) => {
        console.log("Успешный результат:", result);
    })
    .catch((error) => {
        console.log("Ошибка:", error);
    });

sumWithDelay(2, "test")
    .then((result) => {
        console.log("Успешный результат:", result);
    })
    .catch((error) => {
        console.log("Ошибка:", error);
    });
