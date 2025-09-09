const express = require('express')
const controller = require('./controller')
const route = express.Router();

//controllers
console.log('routes');
route.get('/all' , controller.getAllData);

module.exports = route;

