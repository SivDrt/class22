import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHouse } from '../context/HouseContext';

const AddRoomPage = () => {
  const navigate = useNavigate();
  const { addRoom, rooms } = useHouse();

  const [roomType, setRoomType] = useState('');
  const [roomName, setRoomName] = useState('');
  const [roomColor, setRoomColor] = useState('#3498db'); // צבע דיפולטיבי יפה

  const handleSubmit = () => {
    // ולידציה: בדיקה אם שם החדר כבר קיים
    const nameExists = rooms.some(r => r.name === roomName);

    if (roomType === '' || roomName === '' || roomName.length > 5 || nameExists) {
      alert('ERROR');
       // לפי ההוראות בתמונה 5 למטה - חוזרים לדף הבית גם במקרה שגיאה
       navigate('/');
      return;
    }

    // הוספת החדר
    addRoom({
      type: roomType,
      name: roomName,
      color: roomColor
    });

    // מעבר חזרה לדף הבית
    navigate('/');
  };

  // סגנונות לטופס
  const inputStyle = {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #dfe6e9',
    width: '100%',
    maxWidth: '300px',
    fontSize: '1rem',
    marginBottom: '20px',
    fontFamily: 'inherit'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500',
    fontSize: '1.2rem'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ marginBottom: '30px' }}>בחר חדר חדש</h2>

      <div style={{ width: '100%', maxWidth: '300px', textAlign: 'right' }}>
        <label style={labelStyle}>סוג החדר:</label>
        <select 
          style={inputStyle} 
          value={roomType} 
          onChange={(e) => setRoomType(e.target.value)}
        >
          <option value="" disabled>בחר...</option>
          <option value="חדר שינה">חדר שינה</option>
          <option value="אמבטיה/שירותים">אמבטיה/שירותים</option>
          <option value="מטבח">מטבח</option>
        </select>
      </div>

      <div style={{ width: '100%', maxWidth: '300px', textAlign: 'right' }}>
        <label style={labelStyle}>שם החדר (עד 5 תווים):</label>
        <input 
          type="text" 
          style={inputStyle}
          maxLength={5}
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          placeholder="לדוגמה: A"
        />
      </div>

      <div style={{ width: '100%', maxWidth: '300px', textAlign: 'right' }}>
        <label style={labelStyle}>צבע החדר:</label>
        <input 
          type="color" 
          style={{...inputStyle, height: '50px', padding: '5px'}}
          value={roomColor}
          onChange={(e) => setRoomColor(e.target.value)}
        />
      </div>

      <button className="btn-primary" style={{ marginTop: '20px', width: '150px' }} onClick={handleSubmit}>
        צור
      </button>
    </div>
  );
};

export default AddRoomPage;