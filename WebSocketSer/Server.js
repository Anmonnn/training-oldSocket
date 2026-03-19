import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import Chat from './models/Chat.js';
import { authRouter } from './auth/auth.route.js';
import jwt from 'jsonwebtoken';
import User from './models/User.js';
import * as cookie from 'cookie';
import Messages from './models/Messages.js';
import { sequelize } from './db.js';

// 1) При логине не открывает будто бы сокет, при ручном повторном обновлении - да
// 2) При переименовании пользователя все окей - но при обновлении только на фронте показываються старые данные

const userRooms = {}; // { socketId: room }

const app = express();
app.use(cors({ credentials: true, origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(cookieParser());
app.use('/auth', authRouter);

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// ---------------- WEBSOCKETS ------------------

io.use((socket, next) => {
  // try {
  //   const token = socket.handshake.auth?.token;
  //   if (!token) {
  //     return next(new Error('no token'));
  //   }
  //   const decoded = jwt.verify(token, process.env.JWT_SECRET);
  //   socket.user = decoded;
  //   next();
  // } catch (error) {
  //   next(new Error('Invalid token'));
  // }

  console.log('---it is Server zone ---');

  try {
    if (!socket.handshake.headers.cookie) {
      return next(new Error('no token'));
    }

    console.log('start wev socket', socket.handshake.headers.cookie);

    const cookies = cookie.parse(socket.handshake.headers.cookie);
    const token = cookies.accessToken;

    if (!token) {
      return next(new Error('no token'));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = decoded;
    next();
  } catch (error) {
    next(new Error('invalid token'));
  }
});

// io.use((socket, next) => {
//   try {
//     const rawCookies = socket.handshake.headers?.cookie;

//     if (!rawCookies) {
//       console.log('Куки не переданы');
//       return next(new Error('No token'));
//     }

//     console.log('Полученные куки:', rawCookies);

//     const cookies = cookie.parse(rawCookies);
//     const token = cookies.accessToken; // Убедись, что куки называется именно accessToken

//     if (!token) {
//       console.log('Токен не найден в куках');
//       return next(new Error('No token'));
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     socket.user = decoded;
//     console.log('Успешная аутентификация, пользователь:', decoded);

//     next();
//   } catch (error) {
//     console.log('Ошибка аутентификации:', error.message);
//     next(new Error('Invalid token'));
//   }
// });

io.on('connection', async socket => {
  const chats = await Chat.findAll();
  const user = await User.findOne({ where: { id: socket.user.id } });

  // до этого - вместо user.name использовал socket.user.name, от чего был возврат к прежнему нику, это из-за того что
  // этот ник задавался в io.use в начале?

  const initialInfo = {
    chats: chats,
    name: user.name,
  };

  socket.emit('initialInfo', initialInfo);

  socket.on('setUsername', async username => {
    const thisUser = await User.findOne({ where: { id: socket.user.id } });

    await thisUser.update({ name: username });

    // socket.user.name = thisUser.name;
    console.log('My name', thisUser.name);

    // socket.emit('setUsername', thisUser.name);
    socket.emit('initialInfo', { ...initialInfo, name: thisUser.name });
  });

  // socket.on('joinRoom', room => {
  //   if (userRooms[socket.id]) {
  //     socket.leave(userRooms[socket.id]);
  //   }

  //   socket.join(room);
  //   userRooms[socket.id] = room;

  //   // Отправляем историю сообщений новому пользователю
  //   socket.emit('chatHistory', chatHistory[room] || []);
  // });

  socket.on('joinRoom', async room => {
    if (userRooms[socket.id]) {
      socket.leave(userRooms[socket.id]);
    }

    socket.join(room);
    userRooms[socket.id] = room;

    const transaction = await sequelize.transaction();
    try {
      const chat = await Chat.findOne({ where: { name: room }, transaction });
      const user = await User.findAll({ transaction });
      const message = await Messages.findAll({
        where: { chatId: chat.id },
        transaction,
      });

      const result = [];

      for (let i = 0; i < message.length; i++) {
        result.push({
          message: message[i].text,
          sender: user.find(value => value.id === message[i].userId).name,
          id: message[i].userId,
        });
      }

      // if (!chat) {
      //   console.log('Не нашли чат');
      //   return;
      // }

      await transaction.commit();
      // Отправляем историю сообщений новому пользователю
      socket.emit('chatHistory', result || []);
    } catch (error) {
      console.log('error', error);

      await transaction.rollback();
    }
  });

  // socket.on('switchRoom', newRoom => {
  //   const oldRoom = getUserRoom(socket.id);
  //   if (oldRoom) {
  //     socket.leave(oldRoom);
  //   }
  //   socket.join(newRoom);
  // });

  // socket.on('message', ({ room, message }) => {
  //   const sender = users[socket.id] || 'Anonymous';

  //   if (userRooms[socket.id] !== room || !userRooms[socket.id]) {
  //     console.log(
  //       `⚠️ Ошибка: пользователь ${sender} (${socket.id}) не в комнате!`,
  //     );
  //     return;
  //   }

  //   // Сохраняем сообщение в истории
  //   if (!chatHistory[room]) {
  //     chatHistory[room] = [];
  //   }

  //   chatHistory[room].push({ sender, message });

  //   console.log(`💬 Сообщение в ${room} от ${sender}: ${message}`);
  //   // Отправляем пользователям
  //   io.to(room).emit('message', { sender, message });
  // });

  socket.on('message', async ({ room, message }) => {
    const sender = user.name;

    // if (userRooms[socket.id] !== room || !userRooms[socket.id]) {
    //   console.log(
    //     `⚠️ Ошибка: пользователь ${sender} (${socket.id}) не в комнате!`,
    //   );
    //   return;
    // }

    // Сохраняем сообщение в истории
    // if (!chatHistory[room]) {
    //   chatHistory[room] = [];
    // }

    // chatHistory[room].push({ sender, message });

    const chat = await Chat.findOne({ where: { name: room } });

    if (!chat) {
      console.log('Не нашли чат');
      return;
    }

    await Messages.create({
      chatId: chat.id,
      userId: socket.user.id,
      text: message,
    });

    console.log(`💬 Сообщение в ${room} от ${sender}: ${message}`);
    // Отправляем пользователям
    io.to(room).emit('message', { sender, message, id: socket.user.id });
  });

  socket.on('addChat', async ({ name }) => {
    console.log(name);

    if (!name) {
      console.error('Ошибка: newName не должен быть undefined или пустым!');
      return;
    }

    const localChat = await Chat.findOne({ where: { name: name } });

    if (!localChat) {
      await Chat.create({ name: name });

      io.emit('addChat', { name });
    }
  });

  socket.on('deleteChat', async ({ name }) => {
    console.log('here it is delete');

    if (!name) {
      console.error('Ошибка: newName не должен быть undefined или пустым!');
      return;
    }

    const transaction = await sequelize.transaction();

    try {
      const localChat = await Chat.findOne({
        where: { name: name },
        transaction,
      });
      await Messages.destroy({ where: { chatId: localChat.id }, transaction });
      await Chat.destroy({ where: { id: localChat.id }, transaction });

      await transaction.commit();
    } catch (error) {
      console.log('error', error);
      await transaction.rollback();
    }

    // io.emit('initialInfo', { name });
    // const temp = (await Chat.findAll()).filter(value => value.name !== name);
    const actucalChats = await Chat.findAll();

    console.log('chats', actucalChats);

    socket.emit('initialInfo', { ...initialInfo, chats: actucalChats });
  });

  socket.on('disconnect', () => {
    // delete users[socket.id];
    // delete userRooms[socket.id];
  });
});

httpServer.listen(3000, () => {
  console.log('🚀 WebSocket-server: http://localhost:3000');
});
