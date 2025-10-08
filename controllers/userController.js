const session = require("express-session");
const connectDB = require("../db");
const {
  getUsersFromDB,
  loginUserFromDB,
  createUserInDB,
  enableStatusFromDB,
  disableStatusFromDB,
  logoutUserFromDB,
} = require("../services/userServices");

const createUser = async (req, res) => {
  if (Object.values(req.body).length === 4) {
    try {
      const db = await connectDB();
      const status = await createUserInDB(db, req.body);
      if (!status) {
        throw new Error("username is taken!");
      }
      res.redirect("/login");
    } catch (error) {
      res.render("register", { error: error.message });
      console.log(error.message);
    }
  }
};

const getUsers = async (req, res) => {
  try {
    const db = await connectDB();
    let users = await getUsersFromDB(db);
    users = users.filter((user) => user.username != "admin");
    res.render("users", { users });
  } catch (error) {
    console.log(error);
  }
};

const loginUser = async (req, res) => {
  try {
    const db = await connectDB();
    const user = await loginUserFromDB(db, req.body);
    if (!user) {
      return res.send("invalid credentials");
    }
    req.session.user = {
      _id: user._id,
      name: user.username,
      status: user.status,
    };

    if (user.username === "admin") {
      res.redirect("/users");
    } else {
      res.redirect("/");
    }
  } catch (error) {
    console.error(error);
  }
};

const logoutUser = async (req, res) => {
  const db = await connectDB();
  const state = await logoutUserFromDB(db, req.session.user)
  req.session.destroy((err) => {
    if (err) throw err;
    res.redirect("/login");
  });
};

const enableStatus = async (req, res) => {
  const db = await connectDB();
  const state = await enableStatusFromDB(db, req.params.id);
  res.redirect("/users");
};

const disableStatus = async (req, res) => {
  const db = await connectDB();
  const state = await disableStatusFromDB(db, req.params.id);
  res.redirect("/users");
};

module.exports = {
  createUser,
  getUsers,
  loginUser,
  logoutUser,
  enableStatus,
  disableStatus,
};
