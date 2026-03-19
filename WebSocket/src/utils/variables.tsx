// export const socket = io('http://localhost:3000', {
//   // auth: {
//   //   token: localStorage.getItem('token'),
//   // },
// });

// export const connectSocket = () => {
//   return io('http://localhost:3000', {
//     withCredentials: true,
//   });
// };

// ------------------------------------------------------------------------

// export let socket: Socket<DefaultEventsMap, DefaultEventsMap> | null = null;

// export const connectSocket = () => {
//   if (!socket) {
//     socket = io('http://localhost:3000', {
//       auth: {
//         // МБ сделать через cookies
//         token: localStorage.getItem('token'),
//       },
//     });

//     socket.on('connect', () => console.log('WebSocket подключен!'));
//   }

//   return socket;
// };

// ------------------------------------------------------------------------

// export const connectSocket = () => {
//   const socket = io('http://localhost:3000', {
//     withCredentials: true,
//   });

//   console.log(socket);

//   socket.on('connect', () => console.log('Подключено'));
//   socket.on('disconnect', () => console.log('Отключено'));

//   return socket;
// };
