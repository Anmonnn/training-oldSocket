// import { ReactNode, useEffect, useState } from 'react';
// import { Navigate, useLocation } from 'react-router-dom';
// import { connectSocket, socket } from '../utils/variables';

import { ReactNode, useEffect } from 'react';
import { useSocket } from '../utils/SocketProvider';
import { useNavigate } from 'react-router-dom';

export const CheckAuth = ({ children }: { children: ReactNode }) => {
  // const [loading, setLoading] = useState(true);
  // const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const context = useSocket();

  if (!context) {
    throw new Error('SocketContext не найден!');
  }

  const { socket, setAuth } = context;

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('http://localhost:3000/auth/refresh', {
          method: 'POST',
          credentials: 'include', // отправляем cookies для авторизации
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.status === 200) {
          setAuth(true);
          // socket?.connect(); // Подключаем сокет, если авторизация прошла успешно
          if (socket && !socket.connected) {
            socket.connect(); // Подключаем сокет, если авторизация успешна и сокет еще не подключен
          }
        } else {
          setAuth(false);
          navigate('/login'); // Если не авторизован, редиректим на страницу логина
        }
      } catch (error) {
        console.error('Ошибка при проверке авторизации', error);
        // setIsAuthenticated(false);
        navigate('/login');
      } finally {
        // setLoading(false);
      }
    };

    if (!socket) return;
    checkAuth();
  }, [navigate, setAuth, socket]);

  // if (loading) {
  //   return <div>Загрузка...</div>; // Показываем, пока идет проверка авторизации
  // }

  // if (!isAuthenticated) {
  //   return <div>Вы не авторизованы</div>;
  // }

  return <>{children}</>; // Отображаем дочерние компоненты, если авторизован
};
