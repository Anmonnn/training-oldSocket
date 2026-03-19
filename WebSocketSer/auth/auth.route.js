import express from 'express';
import { authController } from './auth.controller.js';

export const authRouter = new express.Router();

authRouter.post('/registration', authController.register);
authRouter.post('/login', authController.login);
authRouter.post('/refresh', authController.refresh);
// authRouter.post('/refresh', authController.refresh);
