import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { io, Socket } from 'socket.io-client';

interface SocketContextProps {
  socket: Socket | null;
  auth: boolean;
  setAuth: React.Dispatch<React.SetStateAction<boolean>>; // Функция для обновления auth
} // добавил два нижних свойства для попытки пересоздания сокета (Случая разлогина по времени)

const SocketContext = createContext<SocketContextProps | undefined>(undefined);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  // const socketRef = useRef<Socket | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [auth, setAuth] = useState(false);

  useEffect(() => {
    // if (!socketRef.current) {
    //   socketRef.current = connectSocket();
    //   // socketRef.current = io('http://localhost:3000', {
    //   //   withCredentials: true,
    //   // });
    //   console.log(socketRef.current);
    // }

    // return () => {
    //   if (socketRef.current) {
    //     socketRef.current.disconnect();
    //   }
    // };

    const newSocket = io('http://localhost:3000', {
      withCredentials: true,
    });

    newSocket.on('connect', () => console.log('WebSocket подключен!'));
    newSocket.on('disconnect', () => console.log('WebSocket отключен!'));

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [auth]);

  return (
    <SocketContext.Provider value={{ socket, auth, setAuth }}>
      {children}
    </SocketContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSocket = () => {
  return useContext(SocketContext);
};
