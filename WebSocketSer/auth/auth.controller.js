import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import 'dotenv/config';
import User from '../models/User.js';

const register = async (req, res) => {
  try {
    const { name, password } = req.body;

    if (!name || !password) {
      return res.status(400).json({ error: 'Заполни поле' });
    }

    if (await User.findOne({ where: { name } })) {
      return res.status(400).json({ error: 'Ник занят' });
    }

    const hashedPassword = await bcrypt.hash(password, 5);
    User.create({ name, password: hashedPassword });

    res.send({ message: 'OK' });
  } catch (error) {
    console.log('Reg error', error);

    res.status(500).json({ error: 'Ошибка сервера' });
  }
};

const login = async (req, res) => {
  try {
    const { name, password } = req.body;

    if (!name || !password) {
      return res.status(400).json({ error: 'Заполни поле' });
    }

    const user = await User.findOne({ where: { name } });

    if (!user) {
      return res.status(400).json({ error: 'Ник ненайден' });
    }

    const isValidPass = await bcrypt.compare(password, user.password);

    if (!isValidPass) {
      return res.status(400).json({ error: 'Неправельный пароль' });
    }

    const accessToken = jwt.sign(
      { id: user.id, name: user.name },
      process.env.JWT_SECRET,
      {
        expiresIn: '5m',
      },
    );

    const refreshToken = jwt.sign(
      { id: user.id, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
    );

    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
      maxAge: 1000 * 60 * 5,
      path: '/',
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
      maxAge: 1000 * 60 * 60 * 1,
      path: '/',
    });

    res.send({ message: 'OK' });
  } catch (error) {
    console.log('Login error', error);

    res.status(500).json({ error: 'Ошибка сервера' });
  }
};

const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(433).send({ message: 'Требуется авторизация' });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

    const newAccessToken = jwt.sign(
      { id: decoded.id, name: decoded.name },
      process.env.JWT_SECRET,
      { expiresIn: '5m' },
    );

    res.cookie('accessToken', newAccessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
      maxAge: 1000 * 60 * 5,
      path: '/',
    });

    res.send({ message: 'OK' });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
};

export const authController = {
  register,
  login,
  refresh,
};
