const mongoose = require('mongoose');

// TODO delete, not used
const sitename = 'mongo_site242509'
const username = 'site242509'
const password = 'ig0Zei9X'

// TODO delete alternative at deployment
// SWITCH in .env
const mongoDB = `${process.env.MONGODB_URI}`; 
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
    console.log('Log errore:', err);
    //process.exit(1); // Exit process with failure
  }
}

module.exports = {
  connectDB
};
