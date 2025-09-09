const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const route = require('./routes');

const gsq = express();
gsq.use(cors());
require('./database');

const PORT = process.env.PORT || 5000

gsq.listen(PORT , ()=>{
	console.log(`Server Running successfully at PORT ${PORT}`);
})



