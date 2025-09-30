const mongoose = require('mongoose');

const mongoDB = `${process.env.MONGODB_URI}`; 

async function connectDB() 
{
  try 
  {
    await mongoose.connect(mongoDB);
  } 
  catch (err) 
  {
    // uncomment for better user experience
    //process.exit(1); // Exit process with failure
  }
}

module.exports = {
  connectDB
};
