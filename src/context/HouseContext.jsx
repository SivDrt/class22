import React, { createContext, useState, useContext } from 'react';

const HouseContext = createContext();

export const useHouse = () => useContext(HouseContext);

export const HouseProvider = ({ children }) => {

  const [rooms, setRooms] = useState([]);


  const addRoom = (newRoom) => {
    setRooms([...rooms, { ...newRoom, products: [] }]);
  };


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