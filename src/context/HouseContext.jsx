import React, { createContext, useState, useContext } from 'react';

const HouseContext = createContext();

export const useHouse = () => useContext(HouseContext);

export const HouseProvider = ({ children }) => {
  // מערך החדרים. כל חדר מכיל שם, סוג, צבע ומערך מוצרים.
  const [rooms, setRooms] = useState([]);

  // הוספת חדר חדש
  const addRoom = (newRoom) => {
    setRooms([...rooms, { ...newRoom, products: [] }]);
  };

  // הוספת מוצר לחדר ספציפי
  const addProductToRoom = (roomName, productType) => {
    setRooms(rooms.map(room => {
      if (room.name === roomName) {
        return {
          ...room,
          products: [...room.products, { type: productType, isOn: false, id: Date.now() }]
        };
      }
      return room;
    }));
  };

  // שינוי סטטוס מוצר (הדלקה/כיבוי)
  const toggleProductState = (roomName, productId) => {
    setRooms(rooms.map(room => {
      if (room.name === roomName) {
        const updatedProducts = room.products.map(prod => {
          if (prod.id === productId) {
            return { ...prod, isOn: !prod.isOn };
          }
          return prod;
        });
        return { ...room, products: updatedProducts };
      }
      return room;
    }));
  };

  const value = {
    rooms,
    addRoom,
    addProductToRoom,
    toggleProductState
  };

  return (
    <HouseContext.Provider value={value}>
      {children}
    </HouseContext.Provider>
  );
};