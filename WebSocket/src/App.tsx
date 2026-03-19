import { Link, Outlet, useNavigate, useParams } from 'react-router-dom';
// import { socket } from './utils/variables';
import { useEffect, useState } from 'react';
import { useSocket } from './utils/SocketProvider';
// import { chatType } from '../../Shared/tYPES/Types'

type chatType = {
  name: string;
  route: string;
};

function App() {
  const [myProfile, setMyProfile] = useState<string>('');
  const [actualChats, setActualChats] = useState<chatType[]>([]);
  const { room } = useParams();
  const navigate = useNavigate();
  const context = useSocket();
  if (!context) {
    throw new Error('SocketContext не найден!');
  }
  const { socket } = context;
  // const [chats] = useState(initialChats);

  const handleAddChat = () => {
    const input = window.prompt('Chat name:');

    if (input?.trim() !== '') {
      socket?.emit('addChat', { name: input });
    }
  };

  const deleteChat = (name: string) => {
    socket?.emit('deleteChat', { name });
  };

  useEffect(() => {
    if (!socket) return;
    console.log('app');

    // История чатов + user
    socket.on('initialInfo', chats => {
      setActualChats(chats.chats);
      setMyProfile(chats.name);
    });

    // слушаем добавление чатов от других пользователей
    socket.on('addChat', chat => setActualChats(prev => [...prev, chat]));
    // socket.on('deleteChat', )
    // socket.on('setUsername', name => setMyProfile(name)); // на фронте и без этого обновлять можно

    return () => {
      if (!socket) return;

      socket.off('initialInfo');
      socket.off('addChat');
      socket.off('deleteChat');
      // socket.off('setUsername'); // на фронте и без этого обновлять можно
    };
  }, [socket]);

  return (
    <div className="flex h-screen w-screen">
      <header className="w-1/4 bg-gray-100 p-4 flex items-center flex-col gap-5">
        <h1 className="text-4xl">{myProfile || 'Anonymous'}</h1>

        <img
          src="https://cdn-icons-png.flaticon.com/512/25/25694.png"
          alt="home"
          onClick={() => navigate('/')}
          className="w-30 transition-transform duration-300 cursor-pointer hover:scale-110"
        />

        <ul className="w-full flex flex-col">
          {actualChats.map(item => (
            <li key={item.name}>
              <Link
                to={`chat/${item.name}`}
                // className="block py-2 px-4 hover:bg-gray-200 text-4xl"
                className={`flex justify-between block py-2 px-4 hover:bg-gray-200 text-4xl ${
                  item.name === room ? 'bg-yellow-100 hover:bg-yellow-200' : ''
                }`}
              >
                {item.name}

                {item.name === room && (
                  <span
                    className="z-10 hover:scale-140 text-red-600"
                    onClick={async () => {
                      await deleteChat(item.name);
                      navigate('/');
                    }}
                  >
                    X
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <button className="self-center" onClick={handleAddChat}>
          Add new Chat
        </button>
      </header>

      <main className="flex flex-col w-full h-full">
        <Outlet context={{ myProfile, setMyProfile }} />
      </main>
    </div>
  );
}

export default App;
