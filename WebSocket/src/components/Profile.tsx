// import { useState } from 'react';
import { useState } from 'react';
import { useSocket } from '../utils/SocketProvider';
// import { useOutletContext } from 'react-router-dom';
// import { socket } from '../utils/variables';

// interface ProfileType {
//   myProfile: string;
//   setMyProfile: Dispatch<SetStateAction<string>>;
// }

export const Profile = () => {
  // const [myProfile, setMyProfile] = useState('');
  const [inputName, setInputName] = useState('');
  const context = useSocket();

  if (!context) {
    throw new Error('SocketContext не найден!');
  }

  const { socket } = context;
  // const { setMyProfile } = useOutletContext<ProfileType>();

  const sendUsername = (event: React.FormEvent) => {
    event.preventDefault();

    if (inputName.trim()) {
      if (!socket) return;
      socket.emit('setUsername', inputName.trim());
      // setMyProfile(inputName);
      setInputName('');
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center">
      <form
        className="flex flex-col items-center justify-center gap-10 p-5 border border-black rounded-2xl"
        onSubmit={sendUsername}
      >
        <label>
          Nickname:{' '}
          <input
            type="text"
            value={inputName}
            placeholder="Set your nickname"
            onChange={event => {
              setInputName(event.target.value);
            }}
            // onKeyDown={event => sendUsername(event)}
          />
        </label>

        <button type="submit">Set</button>
      </form>
    </div>
  );
};
