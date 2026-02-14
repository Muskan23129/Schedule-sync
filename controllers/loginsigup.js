const mongoose = require("mongoose");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const handlelogin = (req, res) => {
  // console.log(req.cookies.token);
  let msg = req.query.msg || null;
  if (!req.cookies.token) {
    res.render("login", { msg });
  } else {
    res.redirect("/dashboard");
  }
};
const handlesignup = (req, res) => {
  // console.log(req.cookies.token);
  let msg = req.query.msg || null;
  if (!req.cookies.token) {
    res.render("signup", { msg });
  } else {
    res.redirect("/dashboard");
  }
};
const handlesignuppost = async (req, res) => {
  const { username, email, password, isAdmin } = req.body;
  // console.log(username,email,password,isAdmin);
  let hashedpassword = await bcrypt.hash(password, 10);
  let isSameUser = await User.findOne({ username });
  if (isSameUser) return res.redirect("/?msg=Username already exists!");
  let isSameEmail = await User.findOne({ email });
  if (isSameEmail) return res.redirect("/?msg=Email already exist!");
  let user = await User.create({
    username,
    email,
    password: hashedpassword,
    isAdmin: isAdmin === "on" ? true : false,
  });
  // console.log(user);
  res.redirect("/login?msg=user registered succesfully");
};
const handleloginpost = async (req, res) => {
  // console.log(req.body);
  const { username, password } = req.body;
  let user = await User.findOne({ username });
  if (!user) return res.redirect("/?msg=User not Found Please signup first!");
  isPasswordMatch = bcrypt.compare(password, user.password);
  if (!isPasswordMatch) return res.render("/login?password incorrect");
  let token = jwt.sign(
    { id: user._id, username: user.username, isAdmin: user.isAdmin },
    process.env.SECRET_KEY,
    { expiresIn: "1h" }
  );
  return res
    .cookie("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
    })
    .redirect(`/dashboard?msg=User login sucessfully&user=${user.username}`);

  // console.log(username,password);
};

module.exports = {
  handlelogin,
  handlesignup,
  handlesignuppost,
  handleloginpost,
};
