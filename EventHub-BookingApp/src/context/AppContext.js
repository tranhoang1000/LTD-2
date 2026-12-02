import React, { createContext, useContext, useMemo, useState } from 'react';
import { MOCK_EVENTS, MOCK_USER } from '../data/mockEvents';

const AppContext = createContext(null);

export const DEFAULT_FILTERS = {
  categories: [],
  timeOption: null,
  selectedDate: null,
  location: 'New York, USA',
  priceMin: 20,
  priceMax: 120,
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(MOCK_USER);
  const [bookmarks, setBookmarks] = useState(['1', '2']);
  const [bookedIds, setBookedIds] = useState([]);
  const [followedOrganizers, setFollowedOrganizers] = useState([]);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(true);

  const toggleBookmark = (eventId) => {
    setBookmarks((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const bookTicket = (eventId) => {
    setBookedIds((prev) => (prev.includes(eventId) ? prev : [...prev, eventId]));
  };

  const toggleFollow = (organizerName) => {
    setFollowedOrganizers((prev) =>
      prev.includes(organizerName)
        ? prev.filter((n) => n !== organizerName)
        : [...prev, organizerName]
    );
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const filteredEvents = useMemo(() => {
    return MOCK_EVENTS.filter((ev) => {
      if (filters.categories.length > 0 && !filters.categories.includes(ev.category)) {
        return false;
      }
      if (filters.timeOption && ev.dateBucket !== filters.timeOption) {
        return false;
      }
      if (ev.price < filters.priceMin || ev.price > filters.priceMax) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const activeFilterCount =
    filters.categories.length +
    (filters.timeOption ? 1 : 0) +
    (filters.priceMin !== DEFAULT_FILTERS.priceMin ||
    filters.priceMax !== DEFAULT_FILTERS.priceMax
      ? 1
      : 0);

  const value = {
    user,
    setUser,
    events: MOCK_EVENTS,
    filteredEvents,
    activeFilterCount,
    bookmarks,
    toggleBookmark,
    bookedIds,
    bookTicket,
    followedOrganizers,
    toggleFollow,
    filters,
    setFilters,
    resetFilters,
    drawerOpen,
    setDrawerOpen,
    filterVisible,
    setFilterVisible,
    unreadNotifications,
    setUnreadNotifications,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
