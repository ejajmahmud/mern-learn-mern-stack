const express = require('express')
const router = express.Router()

const { signupSchema, loginSchema } = require('../validators/auth-validator')
const vaildate = require('../middlewares/validate-middleware')

const { home, register, login, user } = require('../controllers/auth-controller')
const authMiddleware = require('../middlewares/auth-Middleware')

// router.get('/', (req, res) => {
//   res.status(200).send("Hello World! ROUTER Home APIiiiiiii.")
// })

// router.get('/registration', (req, res) => {
//   res.status(200).send("Registration APIiiiiiii.")
// })

router.route('/').get(home)

// router.route('/register').get((req, res) => {
//   res.status(200).send("Registration APIiiiiiii.")
// })

router.route("/register").post(vaildate(signupSchema), register);

router.route('/login').post(vaildate(loginSchema), login)
router.route('/user').get(authMiddleware, user)

module.exports = router
