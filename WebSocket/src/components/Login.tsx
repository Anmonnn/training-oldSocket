import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
// import { connectSocket } from '../utils/variables';

type Log = {
  name: string;
  password: string;
};

export const Login = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<Log>({
    name: '',
    password: '',
  });

  const sendLogin = async () => {
    const body = { name: data.name, password: data.password };

    try {
      // const response =
      await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      // const { token } = await response.json();

      // if (!token) {
      //   throw new Error('no token');
      // }

      // localStorage.setItem('token', token);
    } catch (error) {
      console.log('error', error);
    } finally {
      navigate('/');
      // connectSocket(); // хз нада ли тут
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center">
      <form className="relative flex flex-col items-center justify-center gap-10 p-5 border border-black rounded-2xl">
        <label>
          Nickname:{' '}
          <input
            type="text"
            placeholder="Set your nickname"
            value={data.name}
            onChange={event => {
              setData(prev => ({ ...prev, name: event.target.value }));
            }}
            // onKeyDown={event => sendUsername(event)}
          />
        </label>

        <label>
          Password:{' '}
          <input
            type="password"
            placeholder="Set your Password"
            value={data.password}
            onChange={event => {
              setData(prev => ({ ...prev, password: event.target.value }));
            }}
            // onKeyDown={event => sendUsername(event)}
          />
        </label>

        <NavLink
          to={'/sign_up'}
          className="absolute right-[10px] bottom-[10px]"
        >
          Sign up
        </NavLink>
        <button type="button" onClick={sendLogin}>
          Login
        </button>
      </form>
    </div>
  );
};
