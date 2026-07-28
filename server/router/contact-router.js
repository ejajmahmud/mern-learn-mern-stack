const express = require('express')
const router = express.Router()

const vaildate = require('../middlewares/validate-middleware')

const { contactForm } = require('../controllers/contact-controller')
const contactDataSchema = require('../validators/contact-validator')

router.route('/contact').post(vaildate(contactDataSchema), contactForm)

module.exports = router
