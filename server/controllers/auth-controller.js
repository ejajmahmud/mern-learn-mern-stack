const User = require('../models/user-model')
const bcrypt = require("bcryptjs");

const home = async (req, res, next) => {
  try {
    res.status(200).send("Hello World! ROUTER Home APIiiiiiii.")
  } catch (error) {
    next(error)
  }
}

const register = async (req, res, next) => {
  try {
    const { username, email, phone, password, isAdmin } = req.body

    const userExist = await User.findOne({ email: email })

    if (userExist) {
      return res.status(400).json({ message: "email already exists" })
    }

    const userCreated = await User.create({ username, email, phone, password, isAdmin })
    console.log("🚀 ~ register ~ isAdmin:", isAdmin)

    res
      .status(201)
      .json({
        userCreated,
        token: await userCreated.generateToken(),
        userId: userCreated._id.toString()
      })
  } catch (error) {
    next(error)
  }
}


const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const userExist = await User.findOne({ email })

    if (!userExist) {
      return res.status(400).json("invalid cradentials")
    }

    const userMatch = await userExist.comparePassword(password)

    if (userMatch) {
      let params = {
        message: "login successfull",
        token: await userExist.generateToken(),
        userId: userExist._id.toString()
      }
      if (userExist?.isAdmin) {
        console.log("🚀 ~ login ~ isAdmin:", isAdmin)
        params = { ...params, isAdmin: userExist?.isAdmin }
        console.log("🚀 ~ login ~ isAdmin:", isAdmin)
        console.log("🚀 ~ login ~ isAdmin:", isAdmin)
      }
      return res.status(200).json(params)
    } else {
      return res.status(400).json("invalid email or password")
    }

  } catch (error) {
    next(error)
  }
}

const user = async (req, res, next) => {
  try {
    // const { id } = req.params

    // const userExist = await User.findOne({ _id: id })

    // if (!userExist) {
    //   return res.status(400).json("invalid userId")
    // } else {
    //   const params = {
    //     _id: userExist._id.toString(),
    //     username: userExist.username,
    //     email: userExist.email,
    //     phone: userExist.phone,
    //     isAdmin: userExist.isAdmin
    //   }
    console.log("🚀 ~ user ~ isAdmin:", isAdmin)
    console.log("🚀 ~ user ~ isAdmin:", isAdmin)
    //   return res.status(200).json(params)
    // }
    const userData = req.user;
    return res.status(200).json(userData);
  } catch (error) {
    next(error)
  }
}



module.exports = { home, register, login, user }