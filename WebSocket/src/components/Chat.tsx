import { SetStateAction, useEffect, useState } from 'react';
// import { socket } from '../utils/variables.tsx';
import { useOutletContext, useParams } from 'react-router-dom';
import { useSocket } from '../utils/SocketProvider';

type Messages = {
  sender: string;
  message: string;
};

// interface T {
//   room: string;
// }

export const Chat = () => {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Messages[]>([]);
  const { room } = useParams();
  const context = useSocket();

  console.log('messages', messages);

  const { myProfile } = useOutletContext<{ myProfile: string }>();

  if (!context) {
    throw new Error('SocketContext не найден!');
  }

  const { socket } = context;

  const sendMessage = (event: React.KeyboardEvent<HTMLInputElement>) => {
    event.preventDefault();

    if (newMessage.trim()) {
      if (!socket) return;
      socket.emit('message', { room, message: newMessage });
      setNewMessage('');
    }
  };

  useEffect(() => {
    // setMessages([]);
    if (!socket) return;

    // История сообщения
    socket.on('chatHistory', (history: SetStateAction<Messages[]>) => {
      setMessages(history);
    });

    // Слушает новые сообщения других пользователей
    socket.on('message', ({ sender, message }: Messages) => {
      setMessages(prev => [...prev, { sender, message }]);
    });

    if (room) {
      socket.emit('joinRoom', room);
    }

    return () => {
      if (!socket) return;
      socket.off('chatHistory');
      socket.off('message');
    };
  }, [room, socket]);

  // useEffect(() => {
  //   if (room) {
  //     if (!socket) return;
  //     socket.emit('joinRoom', room);
  //   }
  // }, [room, socket]);

  return (
    <>
      {/* <div>{room}</div> */}

      <ul className="flex-1 flex flex-col-reverse overflow-y-auto p-4 gap-5">
        {messages
          .map((value, index) => (
            <li
              key={index}
              className={`border w-[45%] ${
                myProfile === value.sender
                  ? 'bg-green-100 ml-auto'
                  : 'bg-gray-200'
              }`}
            >
              <h3>{value.sender}:</h3>
              {value.message}
            </li>
          ))
          .reverse()}
      </ul>

      <input
        type="text"
        value={newMessage}
        onChange={event => setNewMessage(event.target.value)}
        onKeyDown={event => {
          if (event.key === 'Enter') {
            sendMessage(event);
          }
        }}
        // onKeyDown={event => sendMessage(event)}
        className="box-border p-4 border w-full"
      />
    </>
  );
};
