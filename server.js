// Example 1

// const http = require('http');

// http.createServer((req, res) => {
//     res.writeHead(200, {'Content-Type': 'text/plain'});
//     res.end('Hello World\n');}).listen(3000)
    
//     console.log('Server running at http://localhost:3000/');



// Example 2

// const connect = require('connect');
// const app = connect();



// function helloWorld(req, res, next) {
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('Hello World');
// };

// app.use(helloWorld);

// app.listen(3000);

//     console.log('Server running at http://localhost:3000/');



// Example 3


// const connect = require('connect');
// const app = connect();

// function logger(req, res, next) {
//     console.log(req.method, req.url);
   
//     next();
// }

// function helloWorld(req, res, next) {
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('Hello World');
// };

// app.use(logger);

// app.use('/hello' , helloWorld);

// app.listen(3000);

//     console.log('Server running at http://localhost:3000/');



// Example 4

// const connect = require('connect');
// const app = connect();

// function logger(req, res, next) {
//     console.log(req.method, req.url);
   
//     next();
// };

// function helloWorld(req, res, next) {
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('Hello World');

// };


// function goodbye(req, res, next) {
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('Goodbye guys');
// };

// app.use(logger);

// app.use('/hello' , helloWorld);
// app.use('/goodbye' , goodbye);

// app.listen(3000);

//     console.log('Server running at http://localhost:3000/');




// Example 5



var express = require('express');
var app = express();

function logger(req, res, next) {
    console.log(req.method, req.url);

    next();
};

function helloWorld(req, res, next) {
    res.send('Hello World');

};


function goodbye(req, res, next) {
    res.send('Goodbye guys');
};

const userObj = { 
    name: 'John Smith', 
    email: 'john@smith.com' 
}

app.get('/user', (req, res) => {
    res.json(userObj);
})


app.get('/user/:userId', (req, res) => {
    console.log(req.params.userId);


    res.json(
        { userId: req.params.userId,
        firstName: 'John',
        lastName: 'Smith'
    }
    )
});
app.use(logger);

app.use('/hello' , helloWorld);
app.use('/goodbye' , goodbye);

app.listen(3000);

    console.log('Server running at http://localhost:3000/');
