const mongoose = require('mongoose');
require('dotenv').config();

const connection_string = process.env.DATABASE;
console.log(connection_string);

mongoose.connect(connection_string).then(()=>{ console.log('database connection established')})
.catch((err)=>{console.error(`Something went wrong ${err}`)});

