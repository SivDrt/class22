import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import AddRoomPage from './components/AddRoomPage';
import RoomPage from './components/RoomPage';

function App() {
  return (
    <div className="app-container">
      <h1 className="main-title">Smart house</h1>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/addroom" element={<AddRoomPage />} />
        {/* נתיב דינמי עבור כל חדר לפי שמו */}
        <Route path="/room/:roomName" element={<RoomPage />} />
      </Routes>
    </div>
  );
}

export default App;