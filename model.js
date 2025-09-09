const mongoose = require('mongoose')

const phonedata = mongoose.Schema({
    category:{
        type:String,
    },
    name: {
        type: String,
    },
    data:{
        type : Array
    }
})


const phones = mongoose.model('data',phonedata)
module.exports = phones