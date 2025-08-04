const express = require("express");
const {
  registerUser,
  currentUser,
  loginUser,
  friendrequest,
  friendRequestById,
  friendRequestAccept,
  AcceptedFriends,
  TwoUserMessages,
  users,
} = require("../controllers/userController");

const router = express.Router();

router.route("/register").post(registerUser);

router.route("/login").post(loginUser);

router.route("/currentuser/:userId").get(currentUser);

router.route("/friend-request").post(friendrequest);

router.route("/friend-request/:userId").get(friendRequestById);

router.route("/friend-request/accept").post(friendRequestAccept);

router.route("/accepted-friends/:userId").get(AcceptedFriends);

router.route("/user/:userId").get(users);
// endpoints to fetch the message between two users in the chatroom

module.exports = router;
