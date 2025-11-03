import React from 'react';
import Signup from './components/Signup';
import Login from './components/Login';
import DsaSheet from './components/DsaSheet';
import Chatbot from './components/Chatbot';
import Payment from './components/Payment';
import { UserProvider } from './context/UserContext';

function App(){
  return (
    <UserProvider>
      <div className="container">
        <h1>DSA Sheet App</h1>
        <div style={{ display:'flex', gap:20 }}>
          <div style={{ width: 320 }}>
            <Signup />
            <Login />
            <Payment />
          </div>
          <div style={{ flex: 1 }}>
            <DsaSheet />
            <Chatbot />
          </div>
        </div>
      </div>
    </UserProvider>
  );
}

export default App;
