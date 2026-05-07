let promise = new Promise(function (resolve, reject) {
    resolve(1);
    setTimeout(() => resolve(2), 1000);
});

promise.then(console.log);

/*
Что выводится на экран? Почему?

На экран выведется 1. Это происходит потому, что объект Promise может изменить
свое состояние (resolve или reject) только один раз. Первый вызов resolve(1)
переводит промис в состояние "fulfilled", а последующий вызов resolve(2) внутри
setTimeout просто игнорируется.
*/
