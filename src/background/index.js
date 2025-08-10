console.log('src/back/index.js');

class BackApp {

    constructor() {
        console.log('BackApp', 'constructor', [this, arguments]);
    }

    run() {
        console.log('BackApp', 'run', [this, arguments]);
    }
}

const app = new BackApp();
app.run();