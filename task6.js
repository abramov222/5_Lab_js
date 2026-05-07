async function wait() {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return 10;
}

function f() {
    // Так как async функция всегда возвращает Promise, мы можем использовать .then() для получения её результата в обычной функции без await
    wait().then((result) => {
        console.log(result);
    });
}

f();
