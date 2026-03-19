import { useState } from 'react';
import { NavLink } from 'react-router-dom';

type Reg = {
  name: string;
  password: string;
  repeatPassword: string;
};

export const Sign_up = () => {
  const [data, setData] = useState<Reg>({
    name: '',
    password: '',
    repeatPassword: '',
  });

  console.log('app');

  const Register = () => {
    const body = { name: data.name, password: data.password };

    console.log('reg', body);

    try {
      if (!(data.repeatPassword === data.password)) {
        throw new Error('Пароли не совпадают');
      }

      fetch('http://localhost:3000/auth/registration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
    } catch (error) {
      console.log('error', error);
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
            onChange={event =>
              setData(prev => ({ ...prev, name: event.target.value }))
            }
            // onKeyDown={event => sendUsername(event)}
          />
        </label>

        <label>
          Password:{' '}
          <input
            type="password"
            placeholder="Set your nickname"
            value={data.password}
            onChange={event =>
              setData(prev => ({ ...prev, password: event.target.value }))
            }
          />
        </label>

        <label>
          Repeat password:{' '}
          <input
            type="password"
            placeholder="Set your Password"
            value={data.repeatPassword}
            onChange={event =>
              setData(prev => ({ ...prev, repeatPassword: event.target.value }))
            }
          />
        </label>

        <NavLink to={'/login'} className="absolute right-[10px] bottom-[10px]">
          Login
        </NavLink>
        <button type="button" onClick={Register}>
          Sign up
        </button>
      </form>
    </div>
  );
};
