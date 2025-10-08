const express = require("express");
const { createUser, getUsers, loginUser, logoutUser, disableStatus, enableStatus } = require("../controllers/userController");
const { loginPage, homePage } = require("../controllers/pageController");
const {isUserAuthenticated, isAdmin} = require("../middleware/auth")
const router = express.Router();


router.get("/", isUserAuthenticated, homePage)

router.get("/login" ,loginPage)
router.post("/login", loginUser)
router.get("/logout", logoutUser)

router.get("/register", async (req, res) => {
  res.render("register");
});

router.get("/users", isAdmin,getUsers)
router.get("/users/:id/enable", isAdmin, enableStatus)
router.get("/users/:id/disable", isAdmin, disableStatus)
router.post("/register", createUser);

module.exports = router