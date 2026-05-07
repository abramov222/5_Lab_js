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

f1Promise(3)
    .then((result1) => {
        console.log("Результат f1(3):", result1);
        return f2Promise(3).then((result2) => {
            let sum1 = result1 + result2;
            console.log("После прибавления f2(3):", sum1);
            return sum1;
        });
    })
    .then((sum1) => {
        return f3Promise(3).then((result3) => {
            let finalSum = sum1 + result3;
            console.log("После прибавления f3(3):", finalSum);
            return finalSum;
        });
    })
    .then((finalResult) => {
        console.log("Итоговый результат:", finalResult);
    });
