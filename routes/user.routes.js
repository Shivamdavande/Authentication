const express = require('express');
const { registerUserController, getAllUsersController } = require('../controllers/user.controller');

const router = express.Router();

router.post('/register', registerUserController);
router.post('/login', loginUserController);

module.exports = router;