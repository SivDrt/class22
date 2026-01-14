import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useHouse } from '../context/HouseContext';
import { FaPlus } from 'react-icons/fa'; // אייקון פלוס

const HomePage = () => {
  const { rooms } = useHouse();
  const navigate = useNavigate();

  // סגנון לכפתור ההוספה העגול
  const addButtonStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-color)',
    border: 'none',
    color: 'white',
    fontSize: '3rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '50px auto',
    boxShadow: '0 10px 20px rgba(74, 144, 226, 0.4)',
    cursor: 'pointer'
  };

  return (
    <div>
      {/* אזור הצגת החדרים */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
        {rooms.map((room, index) => (
          <Link 
            to={`/room/${room.name}`} 
            key={index}
            style={{
              width: '120px',
              height: '120px',
              backgroundColor: room.color, // צבע החדר שנבחר
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'white', // הנחה שטקסט לבן יראה טוב על רוב הצבעים
              fontWeight: 'bold',
              fontSize: '1.5rem',
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
              textShadow: '1px 1px 3px rgba(0,0,0,0.3)',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {room.name}
          </Link>
        ))}
      </div>

      {/* כפתור הוספת חדר */}
      <button style={addButtonStyle} onClick={() => navigate('/addroom')}>
        <FaPlus />
      </button>
      
      {rooms.length === 0 && (
        <p style={{marginTop: '20px', color: '#7f8c8d'}}>לחץ על הפלוס כדי להוסיף את החדר הראשון שלך</p>
      )}
    </div>
  );
};

export default HomePage;