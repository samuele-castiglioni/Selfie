const mongoose = require('mongoose');

// TODO delete, not used
const sitename = 'mongo_site242509'
const username = 'site242509'
const password = 'ig0Zei9X'

// TODO delete alternative at deployment
const mongoDB = `${process.env.MONGODB_URI}`; 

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
    // TODO keep or delete?
    //process.exit(1); // Exit process with failure
  }
}

module.exports = {
  connectDB
};
