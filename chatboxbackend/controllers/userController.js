const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const Message = require("../models/messageModels");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { request } = require("express");

//Register a user
//routes POST /api/user/register
// access public
const registerUser = asyncHandler(async (req, res) => {
  const { username, email, password, image } = req.body;
  if (!username || !email || !password || !image) {
    res.status(400);
    throw new Error("All fields are mandatory!");
  }
  const userAvailable = await User.findOne({ email });
  if (userAvailable) {
    res.status(400);
    throw new Error("User already registered!");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log("Hashed Password: ", hashedPassword);
  const user = await User.create({
    username,
    email,
    password: hashedPassword,
    image,
  });
  res.status(201).json(user);
  if (user) {
    res.status(201).json({ _id: user.id, email: user.email });
  } else {
    res.status(400);
    throw new Error("User data is not valid");
  }
  res.json({ message: "Register the user" });
});

//Register a user
//routes POST /api/user/login
// access public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("Please provide both Email and Password.");
  }
  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user.password))) {
    const accessToken = jwt.sign(
      {
        user: {
          username: user.username,
          email: user.email,
          id: user.id,
        },
      },
      process.env.ACCESS_TOKEN_SECERT,
      { expiresIn: "30m" }
    );
    res.status(200).json({ accessToken });
  } else {
    res.status(401);
    throw new Error("email or password is not valid");
  }
});
//Register a user
//routes POST /api/user/current
// access private
const currentUser = asyncHandler(async (req, res) => {
  try {
    const loggedInUserId = req.params.userId;

    if (!loggedInUserId.match(/^[0-9a-zA-Z]{24}$/)) {
      // Check if loggedInUserId is a valid ObjectId
      return res.status(400).json({ message: "Invalid user ID" });
    }

    // Find all users except the logged-in user
    const users = await User.find({ _id: { $ne: loggedInUserId } });
    console.log(users);
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching users" });
  }
});

const friendrequest = asyncHandler(async (req, res) => {
  const { currentUserId, selectedUserId } = req.body;
  try {
    //update the recepient's friendRequestsArray!
    await User.findByIdAndUpdate(selectedUserId, {
      $push: { friendRequest: currentUserId },
    });

    //update the sender's sentFriendRequestsArray!
    await User.findByIdAndUpdate(currentUserId, {
      $push: { sentFriendRequests: selectedUserId },
    });
    res.status(200);
  } catch (error) {
    res.sendStatus(500);
  }
});
const friendRequestById = asyncHandler(async (req, res) => {
  try {
    const { userId } = req.params;

    //fetch the user document based on the User id
    const user = await User.findById(userId)
      .populate("friendRequest", "username email image")
      .lean();
    const friendRequests = user.friendRequest;
    res.json(friendRequests);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
//endpoint to a accept a friend-request of a particular person
const friendRequestAccept = asyncHandler(async (req, res) => {
  try {
    const { senderId, recepientId } = req.body;

    //retrieve the documents of the sender and the recipient
    const sender = await User.findById(senderId);
    const recepient = await User.findById(recepientId);

    sender.friends.push(recepientId);
    recepient.friends.push(senderId);

    recepient.friendRequest = recepient.friendRequest.filter(
      (request) => request.toString() !== senderId.toString()
    );
    sender.sentFriendRequests = sender.sentFriendRequests.filter(
      (request) => request.toString() !== recepientId.toString
    );
    await sender.save();
    await recepient.save();

    res.status(200).json({ message: "friend Request accepted succesfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

const AcceptedFriends = asyncHandler(async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).populate(
      "friends",
      "username email image"
    );
    const acceptedFriends = user.friends;
    res.json(acceptedFriends);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
const logoutUser = asyncHandler(async (req, res) => {
  try {
    if (!req.params.id) return res.json({ msg: "User id is required " });
    onlineUsers.delete(req.params.id);
    return res.status(200).send();
  } catch (ex) {
    next(ex);
  }
});

const users = asyncHandler(async (req, res) => {
  try {
    const { userId } = req.params;

    // fetch the user data from the user ID
    const recepientId = await User.findById(userId);

    res.json(recepientId);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = {
  registerUser,
  loginUser,
  currentUser,
  logoutUser,
  friendrequest,
  friendRequestById,
  friendRequestAccept,
  AcceptedFriends,
  users,
};
