// const express = require('express');
import express from 'express';
import authController, { bulkSearch, sendTransaction } from '../controllers/auth.js'
import { auth } from '../utils/middleware.js';

const router = express.Router();


router.post('/signup', authController.register);
router.post('/signin', authController.signin);
router.post('/getPasswordResetToken', authController.resetPassword);
router.post('/updatePassword', authController.updatePassword);
router.get('/bulkUserData',auth, bulkSearch);
router.post('/sendMoney', auth, sendTransaction);

export default router;