const phones = require('./model');

exports.getAllData = async(req,res) => {
    console.log('inside getAllData')
    try{
        const result = await phones.find();
        console.log(result);
        res.status(200).json(result)
    }catch(error){
        res.status(500).json(error);
    }
}