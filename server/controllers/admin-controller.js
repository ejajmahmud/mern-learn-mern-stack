const Contact = require('../models/contact-model')
const User = require('../models/user-model')

const home = async (req, res, next) => {
  try {
    res.status(200).send("Hello World! ROUTER Admin Home APIiiiiiii.")
  } catch (error) {
    next(error)
  }
}

const getAllUsers = async (req, res, next) => {
  try {
    const currentUserId = req.userID
    const users = await User.find({ _id: { $ne: currentUserId } }, { password: 0 })    // remove password key
    // const users = req.users;
    if (users.length > 0) {
      return res.status(200).json(users)
    } else {
      return res.status(400).json({ message: "No users found" })
    }
  } catch (error) {
    next(error)
  }
}

const getUserById = async (req, res, next) => {
  try {
    const user = await User.findOne({ _id: req?.params?.id });
    return res.status(200).json(user)
  } catch (error) {
    next(error)
  }
}

const updateUserById = async (req, res, next) => {
  try {
    const userId = req?.params?.id
    const data = req.body
    const updatedUserData = await User.updateOne({ _id: userId }, { $set: data });
    return res.status(200).json(updatedUserData)
  } catch (error) {
    next(error)
  }
}

const deleteUser = async (req, res, next) => {
  try {
    await User.deleteOne({ _id: req?.params?.id });
    return res.status(200).json({ message: `User deleted successfully`, userId: req?.params?.id })
  } catch (error) {
    next(error)
  }
}

const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find();
    // const contacts = req.contacts;
    if (contacts.length > 0) {
      return res.status(200).json(contacts)
    } else {
      return res.status(400).json({ message: "No contacts found" })
    }
  } catch (error) {
    next(error)
  }
}

const deleteContact = async (req, res, next) => {
  try {
    await Contact.deleteOne({ _id: req?.params?.id });
    return res.status(200).json({ message: `Contact deleted successfully`, contactId: req?.params?.id })
  } catch (error) {
    next(error)
  }
}

module.exports = { home, getAllUsers, getUserById, updateUserById, deleteUser, getAllContacts, deleteContact }