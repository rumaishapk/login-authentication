import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const saltRounds = 10;
const secretkey = "mysecretkey";
const getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndUpdate(id, req.body);
    if (!user) {
      return res.status(404).json({ message: "user not find" });
    }
    const UpdatedUser = await User.findById(id);
    res.status(200).json(UpdatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hash = await bcrypt.hash(password, saltRounds);
    const userinfo = {
      username,
      email,
      password: hash,
    };

    const user = await User.create(userinfo);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const UpdatedUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await user.findByIdAndUpdate(id, req.body);
    if (!user) {
      return res.status(404).json({ message: "user not find" });
    }
    const UpdatedUser = await Product.findById(id);
    res.status(200).json(UpdatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      res.status(404).json({ message: "user not find" });
    }
    res.status(200).json({ message: "username deleted sucsessfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { password, username } = req.body;
    const user = await User.findOne({ username });
    console.log("test", user);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const token = jwt.sign({ user }, secretkey, { expiresIn: "1d" });
    res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//token verification

const middleWare = (req, res, next) => {
  const token = req.headers.authorization;
  console.log(token);

  try {
    if (!token) {
      return res.status(401).json({ message: "No token" });
    }
    const verified = jwt.verify(token, secretkey);

    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ message: "Invalid token" });
  }
};

export {
  getUsers,
  getUser,
  createUser,
  UpdatedUser,
  deleteUser,
  login,
  middleWare,
};
