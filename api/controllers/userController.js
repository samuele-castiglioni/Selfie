const updateUserController = require('./updateUserController');
const User = require('../models/user');
const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken'); 
const { ObjectId } = require('mongoose').Types;

exports.userList = (req, res, next) => {
    res.send(`@Everyone`);
}

exports.userGET = async (req, res, next) => {
  const userD = await User.findById(req.params.userID);
  // TODO this was without semicolon
  let user = userD.toObject();
  user.password = undefined;
  user.id = userD.id;
  user._id = undefined;
  user.__v = undefined;
  res.json(user);
}

// TODO should leave those blank???
exports.userPOST = (req, res, next) => {
    
}

exports.userPUT = async (req, res, next) => {
  const { name, surname, email, cellphone } = req.body;
  let userID = req.params.userID;

  if (!name && !surname && !email && !cellphone) 
  {
    return res.status(400).send({message: 'At least one field should be updated.'});
  }

  try {
    console.log('finding user');
    // make the userID a Mongoose Object
    userID = new ObjectId(userID);
    const existingUser = await User.findOne({ _id: userID });

    if (!existingUser) {
      return res.status(404).send({message: 'User does not exist.'});
    }

    const updateFields = {};
    if (name !== undefined) updateFields.name = name;
    if (surname !== undefined) updateFields.surname = surname;
    if (email !== undefined) updateFields.email = email;
    if (cellphone !== undefined) updateFields.cellphone = cellphone;
 
    console.log('updating user');
    const updatedUser = await User.findByIdAndUpdate(
      userID,
      { $set: updateFields },
      { new: true } // Return updated document
    );

    const token = jwt.sign(
    { 
      userId: updatedUser._id, 
      name: updatedUser.name, 
      surname: updatedUser.surname, 
      email: updatedUser.email,
      cellphone: updatedUser.cellphone,
    },
    process.env.JWT_SECRET // secret key from config.env
 // uncommenting this will make the token expire
 // { expiresIn: '1h' } 
    );

    res.status(200).send({ 
      token: token, 
      user: updatedUser,
      message: 'User updated successfully!' 
    });

  } 
  catch (error) {
    console.error('User update error:', error);
    res.status(500).send({message: 'Error updating user.'});
  }
}

// TODO those too...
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
