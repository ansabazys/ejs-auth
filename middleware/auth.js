const isUserAuthenticated = (req, res, next) => {
  if (req.session.user && req.session.user.status == "active") {
    next();
  } else {
    res.redirect("/login")
  }
};

const isAdmin = (req, res, next) => {
  if (req.session.user.name === "admin") {
    next();
  } else {
    res.redirect("/login");
  }
};

module.exports = { isUserAuthenticated, isAdmin };
