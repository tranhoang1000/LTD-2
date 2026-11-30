import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { events } from '../data/events';

const EventContext = createContext();

const safeParseArray = (raw) => {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function EventProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    (async () => {
      const [[, rawFavorites], [, rawTickets]] = await AsyncStorage.multiGet([
        'favorites',
        'tickets',
      ]);
      setFavorites(safeParseArray(rawFavorites));
      setTickets(safeParseArray(rawTickets));
    })();
  }, []);

  const toggleFavorite = async (id) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      AsyncStorage.setItem('favorites', JSON.stringify(next));
      return next;
    });
  };

  const buyTicket = async (event) => {
    if (tickets.some((item) => item.id === event.id)) return false;
    const next = [...tickets, event];
    setTickets(next);
    await AsyncStorage.setItem('tickets', JSON.stringify(next));
    return true;
  };

  const cancelTicket = async (eventId) => {
    const next = tickets.filter((item) => item.id !== eventId);
    setTickets(next);
    await AsyncStorage.setItem('tickets', JSON.stringify(next));
  };

  return (
    <EventContext.Provider
      value={{
        events,
        favorites,
        tickets,
        toggleFavorite,
        buyTicket,
        cancelTicket,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export const useEvents = () => useContext(EventContext);
