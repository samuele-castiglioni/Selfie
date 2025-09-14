// TODO change path -> absolute path were the .env is stored
require('dotenv').config({ path: '/home/samuele/Projects/Progetto_TW/.env' })

const mongoose = require('mongoose');

const sitename = 'mongo_site242509'
const username = 'site242509'
const password = 'ig0Zei9X'

const mongoDB = `${process.env.MONGODB_URI}`; 
console.log('in configDB')
console.log(mongoDB)
//const mongoDB = 'mongodb://site242509:ig0Zei9X@mongo_site242509:27017/admin'; // uni network

async function connectDB() 
{
  try 
  {
    await mongoose.connect(mongoDB);
    console.log('Connected to MongoDB.'); 
  } 
  catch (err) 
  {
    console.error('Error connecting to MongoDB:', err); 
    process.exit(1); // Exit process with failure
  }
}

module.exports = {
  connectDB
};
