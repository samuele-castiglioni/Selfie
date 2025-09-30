const mongoose = require('mongoose');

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
    // uncomment for better user experience
    //process.exit(1); // Exit process with failure
  }
}

module.exports = {
  connectDB
};
