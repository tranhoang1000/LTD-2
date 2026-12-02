import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_MESSAGES, MOCK_EVENTS, MOCK_USER } from '../data/mockEvents';

const STORAGE_KEY = '@eventhub_booking_state_v1';
const AppContext = createContext(null);

export const DEFAULT_FILTERS = {
  categories: [],
  timeOption: null,
  selectedDate: null,
  location: 'New York, USA',
  priceMin: 20,
  priceMax: 120,
  priceActive: false,
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'David Silbia invited you to Jo Malone London',
    time: 'Just now',
    icon: 'mail-open-outline',
    color: '#5669FF',
    read: false,
  },
  {
    id: 'n2',
    title: 'International Band Music Concert starts in 2 days',
    time: '2 hrs ago',
    icon: 'musical-notes-outline',
    color: '#F59762',
    read: false,
  },
  {
    id: 'n3',
    title: 'Use promo code EVENT20 for $20 off your next ticket!',
    time: 'Yesterday',
    icon: 'gift-outline',
    color: '#29D697',
    read: false,
  },
];

export function AppProvider({ children }) {
  const [user, setUser] = useState(MOCK_USER);
  const [customEvents, setCustomEvents] = useState([]);
  const [bookmarks, setBookmarks] = useState(['1', '2']);
  const [tickets, setTickets] = useState([]);
  const [followedOrganizers, setFollowedOrganizers] = useState([]);
  const [eventReviews, setEventReviews] = useState({});
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailDigest: false,
    locationServices: true,
  });

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [createEventVisible, setCreateEventVisible] = useState(false);
  const [toast, setToast] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  const showToast = (message, icon = 'checkmark-circle', type = 'success') => {
    setToast({ id: Date.now(), message, icon, type });
  };

  // Load persisted user & booking state on startup
  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!mounted || !raw) return;
        const parsed = JSON.parse(raw);
        if (parsed.user) {
          setUser((prev) => ({ ...prev, ...parsed.user, avatar: MOCK_USER.avatar }));
        }
        if (Array.isArray(parsed.customEvents)) setCustomEvents(parsed.customEvents);
        if (Array.isArray(parsed.bookmarks)) setBookmarks(parsed.bookmarks);
        if (Array.isArray(parsed.tickets)) setTickets(parsed.tickets);
        if (Array.isArray(parsed.followedOrganizers)) {
          setFollowedOrganizers(parsed.followedOrganizers);
        }
        if (parsed.eventReviews) setEventReviews(parsed.eventReviews);
        if (Array.isArray(parsed.messages)) setMessages(parsed.messages);
        if (Array.isArray(parsed.notifications)) setNotifications(parsed.notifications);
        if (parsed.settings) setSettings(parsed.settings);
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Save state whenever key entities change
  useEffect(() => {
    if (!hydrated) return;
    const { avatar: _omitAvatar, ...serializableUser } = user;
    const payload = {
      user: serializableUser,
      customEvents,
      bookmarks,
      tickets,
      followedOrganizers,
      eventReviews,
      messages,
      notifications,
      settings,
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {});
  }, [
    hydrated,
    user,
    customEvents,
    bookmarks,
    tickets,
    followedOrganizers,
    eventReviews,
    messages,
    notifications,
    settings,
  ]);

  const events = useMemo(() => {
    const combined = [...customEvents, ...MOCK_EVENTS];
    return combined.map((ev) => ({
      ...ev,
      reviews: [...(eventReviews[ev.id] || []), ...(ev.reviews || [])],
    }));
  }, [customEvents, eventReviews]);

  const bookedIds = useMemo(
    () => tickets.filter((t) => t.status !== 'cancelled').map((t) => t.eventId),
    [tickets]
  );

  const toggleBookmark = (eventId) => {
    setBookmarks((prev) => {
      const exists = prev.includes(eventId);
      showToast(
        exists ? 'Removed from Bookmarks' : 'Saved to Bookmarks',
        exists ? 'bookmark-outline' : 'bookmark',
        exists ? 'info' : 'success'
      );
      return exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
    });
  };

  const bookTicket = ({
    eventId,
    tier = 'Standard',
    quantity = 1,
    unitPrice = 0,
    totalPaid = 0,
    paymentMethod = 'Visa •••• 4242',
    promoApplied = null,
  }) => {
    const newTicket = {
      id: `TKT-${Math.floor(100000 + Math.random() * 900000)}`,
      eventId,
      tier,
      quantity,
      unitPrice,
      totalPaid,
      paymentMethod,
      promoApplied,
      bookedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'upcoming',
    };
    setTickets((prev) => [newTicket, ...prev.filter((t) => t.eventId !== eventId)]);
    return newTicket;
  };

  const cancelTicket = (ticketId) => {
    setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    showToast('Ticket booking cancelled & refunded', 'information-circle', 'info');
  };

  const toggleFollow = (organizerName) => {
    setFollowedOrganizers((prev) => {
      const exists = prev.includes(organizerName);
      showToast(
        exists ? `Unfollowed ${organizerName}` : `Following ${organizerName}`,
        exists ? 'person-remove-outline' : 'person-add',
        exists ? 'info' : 'success'
      );
      return exists
        ? prev.filter((n) => n !== organizerName)
        : [...prev, organizerName];
    });
  };

  const createEvent = (payload) => {
    const newEv = {
      id: `custom-${Date.now()}`,
      title: payload.title,
      shortTitle:
        payload.title.length > 22 ? `${payload.title.slice(0, 20)}...` : payload.title,
      dateBadgeDay: payload.day || '20',
      dateBadgeMonth: payload.month || 'MAY',
      calendarDay: Number(payload.day) || 20,
      dateFormatted: payload.dateFormatted || '20 May, 2026',
      timeFormatted: payload.timeFormatted || 'Saturday, 6:00PM - 10:00PM',
      compactDate: `${payload.day || '20'}TH ${payload.month || 'MAY'}- SAT -6:00 PM`,
      listDate: `Sat, ${payload.month || 'May'} ${payload.day || '20'} • 6:00 PM`,
      venue: payload.venue,
      address: `${payload.venue} • ${payload.city || user.location}`,
      category: payload.category || 'Music',
      price: Number(payload.price) || 45,
      goingCount: 1,
      capacity: 150,
      ticketsLeft: 149,
      rating: 5.0,
      isUpcoming: true,
      isNearby: true,
      dateBucket: 'Today',
      city: payload.city || user.location,
      artworkKey: payload.artworkKey || 'gala_festival',
      fallbackColor: '#D5D8FC',
      organizer: {
        name: user.name,
        role: 'Host (You)',
        eventsHosted: 1,
        followers: 346,
        bio: user.bio,
        avatar: MOCK_USER.avatar,
      },
      about: payload.about || 'Hosted via EventHub live event creator.',
      reviews: [],
      mapPos: {
        x: 0.25 + Math.random() * 0.5,
        y: 0.28 + Math.random() * 0.35,
      },
    };
    setCustomEvents((prev) => [newEv, ...prev]);
    showToast('Event published live!', 'sparkles');
    return newEv;
  };

  const addReview = (eventId, review) => {
    setEventReviews((prev) => ({
      ...prev,
      [eventId]: [
        {
          id: `rev-${Date.now()}`,
          author: user.name,
          rating: review.rating,
          text: review.text,
        },
        ...(prev[eventId] || []),
      ],
    }));
    showToast('Thanks for sharing your review!', 'star');
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const msg = {
      id: `m-${Date.now()}`,
      sender: 'You',
      role: 'Guest',
      text: text.trim(),
      time: 'Just now',
      fromMe: true,
    };
    setMessages((prev) => [...prev, msg]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `m-reply-${Date.now()}`,
          sender: 'Ashfak Sayem',
          role: 'Organizer',
          text: 'Got it! Our team looks forward to welcoming you at the venue.',
          time: 'Just now',
          fromMe: false,
        },
      ]);
    }, 650);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const resetDemoData = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
    setUser(MOCK_USER);
    setCustomEvents([]);
    setBookmarks(['1', '2']);
    setTickets([]);
    setFollowedOrganizers([]);
    setEventReviews({});
    setMessages(INITIAL_MESSAGES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setFilters(DEFAULT_FILTERS);
    showToast('Demo data restored to default!', 'refresh');
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      if (filters.categories.length > 0 && !filters.categories.includes(ev.category)) {
        return false;
      }
      if (filters.timeOption && ev.dateBucket !== filters.timeOption) {
        return false;
      }
      if (filters.selectedDate && ev.calendarDay !== filters.selectedDate) {
        return false;
      }
      if (filters.priceActive && (ev.price < filters.priceMin || ev.price > filters.priceMax)) {
        return false;
      }
      return true;
    });
  }, [events, filters]);

  const activeFilterCount =
    filters.categories.length +
    (filters.timeOption ? 1 : 0) +
    (filters.selectedDate ? 1 : 0) +
    (filters.priceActive ? 1 : 0);

  const unreadNotifications = notifications.some((n) => !n.read);

  const value = {
    user,
    setUser,
    events,
    filteredEvents,
    activeFilterCount,
    bookmarks,
    toggleBookmark,
    tickets,
    bookedIds,
    bookTicket,
    cancelTicket,
    followedOrganizers,
    toggleFollow,
    createEvent,
    addReview,
    messages,
    sendMessage,
    notifications,
    unreadNotifications,
    markAllNotificationsRead,
    settings,
    setSettings,
    filters,
    setFilters,
    resetFilters,
    drawerOpen,
    setDrawerOpen,
    filterVisible,
    setFilterVisible,
    createEventVisible,
    setCreateEventVisible,
    toast,
    showToast,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
