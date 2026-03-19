import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import App from './App.tsx';
import { Chat } from './components/Chat.tsx';
import { Profile } from './components/Profile.tsx';
// import { CheckAuth } from './components/CheckAuth.tsx';
import { Login } from './components/Login.tsx';
import { Sign_up } from './components/Singn_up.tsx';
import { SocketProvider } from './utils/SocketProvider.tsx';
import { CheckAuth } from './components/CheckAuth.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <SocketProvider>
        <Routes>
          <Route
            path="/"
            element={
              <CheckAuth>
                <App />
              </CheckAuth>
            }
          >
            <Route index element={<Profile />} />
            <Route path="chat/:room" element={<Chat />} />
          </Route>

          <Route path="login" element={<Login />} />
          <Route path="sign_up" element={<Sign_up />} />

          <Route path="*" element={<div>PAGE NOT FOUND</div>} />

          {/* <Route path="*" element={<p>Page not FOUND</p>} /> */}
          {/* <Route path="*" element={<p>Page not FOUND</p>} /> */}
        </Routes>
      </SocketProvider>
    </BrowserRouter>
  </StrictMode>,
);
