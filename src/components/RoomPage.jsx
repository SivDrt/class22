import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useHouse } from '../context/HouseContext';
import { FaLightbulb, FaMusic, FaShower, FaWind, FaPlusCircle } from 'react-icons/fa'; // תוקן כאן ל-FaMusic
import './RoomPage.css';

const RoomPage = () => {
  const { roomName } = useParams();
  const { rooms, addProductToRoom, toggleProductState } = useHouse();
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  // מציאת החדר הנוכחי לפי השם ב-URL
  const currentRoom = rooms.find(r => r.name === roomName);

  if (!currentRoom) {
    return <h2>החדר לא נמצא!</h2>;
  }

  const productOptions = [
    { value: 'מזגן', label: 'מזגן', icon: <FaWind /> },
    { value: 'מנורה', label: 'מנורה', icon: <FaLightbulb /> },
    { value: 'מערכת סטריאו', label: 'מערכת סטריאו', icon: <FaMusic /> }, // תוקן גם כאן
    { value: 'דוד', label: 'דוד', icon: <FaShower /> },
  ];

  const handleAddProduct = () => {
    if (!selectedProduct) {
       alert('ERROR'); return;
    }
      
    // בדיקה 1: מקסימום 5 מוצרים בחדר
    if (currentRoom.products.length >= 5) {
      alert('ERROR: מקסימום 5 מוצרים בחדר');
      return;
    }

    // בדיקה 2: דוד רק באמבטיה
    if (selectedProduct === 'דוד' && currentRoom.type !== 'אמבטיה/שירותים') {
      alert('ERROR: דוד ניתן להוסיף רק לאמבטיה');
      return;
    }

    // בדיקה 3: מקסימום מערכת סטריאו אחת
    if (selectedProduct === 'מערכת סטריאו' && currentRoom.products.some(p => p.type === 'מערכת סטריאו')) {
      alert('ERROR: כבר קיימת מערכת סטריאו בחדר זה');
      return;
    }

    // הוספה מוצלחת
    addProductToRoom(currentRoom.name, selectedProduct);
    setShowAddProduct(false); // סגירת חלונית ההוספה
    setSelectedProduct(''); // איפוס הבחירה
  };

  // פונקציית עזר לקבלת האייקון הנכון למוצר
  const getProductIcon = (type) => {
      const option = productOptions.find(opt => opt.value === type);
      return option ? option.icon : null;
  };

  return (
    <div>
      <div className="room-details">
        <p><strong>שם החדר:</strong> {currentRoom.name}</p>
        <p><strong>סוג החדר:</strong> {currentRoom.type}</p>
      </div>

      {/* כפתור לפתיחת אזור הוספת מוצר */}
      {!showAddProduct && (
        <button className="btn-primary" onClick={() => setShowAddProduct(true)}>
          הוסף מוצר <FaPlusCircle style={{marginRight: '8px', verticalAlign: 'middle'}}/>
        </button>
      )}

      {/* אזור הוספת מוצר (מופיע רק כשלוחצים) - תמונה 0 */}
      {showAddProduct && (
        <div className="add-product-section">
          <h3 style={{marginBottom: '15px'}}>בחר מוצר</h3>
          <select 
            style={{ padding: '10px', borderRadius: '8px', width: '100%', marginBottom: '15px' }}
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
          >
            <option value="" disabled>בחר...</option>
            {productOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <div style={{display: 'flex', gap: '10px', justifyContent: 'center'}}>
             <button className="btn-primary" onClick={handleAddProduct} style={{backgroundColor: '#2ecc71'}}>הוסף</button>
             <button className="btn-primary" onClick={() => setShowAddProduct(false)} style={{backgroundColor: '#95a5a6'}}>ביטול</button>
          </div>
        </div>
      )}

      {/* רשת המוצרים - תמונה 2 */}
      <div className="products-grid">
        {currentRoom.products.map((product) => (
          <div 
            key={product.id}
            className={`product-card ${product.isOn ? 'on' : 'off'}`}
            onClick={() => toggleProductState(currentRoom.name, product.id)}
          >
            <div className="product-icon">{getProductIcon(product.type)}</div>
            {product.type}
            <div style={{fontSize: '0.8rem', marginTop: '5px'}}>{product.isOn ? 'פועל' : 'כבוי'}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomPage;