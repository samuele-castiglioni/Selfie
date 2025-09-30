const User = require('../models/user');
const asyncHandler = require('express-async-handler');

exports.userList = (req, res, next) => {
    res.send(`@Everyone`);
}

exports.userGET = async (req, res, next) => {
  const userD = await User.findById(req.params.userID);
  let user = userD.toObject()
  user.password = undefined;
  user.id = userD.id;
  user._id = undefined;
  user.__v = undefined;
  res.json(user);
}

exports.userPOST = (req, res, next) => {
    
}

exports.userPUT = (req, res, next) => {
    
}

exports.userDELETE = (req, res, next) => {

}

// TIME MACHINE 

exports.userTimePOST = (req, res, next) => {
  // I don't think we need this as we default the user's time to the present
}

exports.userTimeGET = async (req, res, next) => {
    try{
      const response = await User.findById({ _id : req.params.userID }).select('time');
      //console.log("Time fetched from DB:", response.time);
      res.json({ time: response.time });
    }catch(error){
      console.log("Error while fetching time from DB: ", error);
    }
}

exports.userTimePUT = async (req, res, next) => {
  try{
    let newTime = null;
    if(req.body.time && req.body.time != null) newTime = new Date(req.body.time);
    const updatedUser = await User.findByIdAndUpdate({ _id : req.params.userID },
      { $set: { time: newTime }}, { new: true });
    if(!updatedUser) res.status(404).json({ message: "user not found "});
    //console.log("New time set for user: ", updatedUser.time);
    res.status(201).json({ message: "Time updated", time: updatedUser.time});
  }catch(error){
    console.log("Error while updating time on DB: ", error);
  }
}
