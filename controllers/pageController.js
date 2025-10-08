module.exports = {
    loginPage: (req, res) => res.render("login"),
    homePage: (req, res) => res.render("home", {user: req.session.user})
}