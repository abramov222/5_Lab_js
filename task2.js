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

readConfigPromise("myConfig")
    .then(() => doQueryPromise("select * from cities"))
    .then(() => httpGetPromise("http://google.com"))
    .then(() => readFilePromise("README.md"))
    .then(() => {
        console.log("It is done!");
    });
