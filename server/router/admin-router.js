const express = require('express');
const router = express.Router();
const { home, getAllUsers, getAllContacts, deleteUser, getUserById, updateUserById, deleteContact } = require('../controllers/admin-controller');
const authMiddleware = require('../middlewares/auth-Middleware');
const adminMiddleware = require('../middlewares/admin-middleware');
const vaildate = require('../middlewares/validate-middleware');
const { updateUserSchema } = require('../validators/auth-validator');


router.route('/').get(home)
router.route('/users').get(authMiddleware, adminMiddleware, getAllUsers)
router.route('/user/:id').get(authMiddleware, adminMiddleware, getUserById)
router.route('/user/update/:id').patch(authMiddleware, adminMiddleware, vaildate(updateUserSchema), updateUserById)
router.route('/user/delete/:id').delete(authMiddleware, adminMiddleware, deleteUser)
router.route('/contacts').get(authMiddleware, adminMiddleware, getAllContacts)
router.route('/contact/delete/:id').delete(authMiddleware, adminMiddleware, deleteContact)

module.exports = router