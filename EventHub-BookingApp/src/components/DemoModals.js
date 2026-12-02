import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Switch,
  StyleSheet,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Rect } from 'react-native-svg';
import { COLORS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import PrimaryButton from './PrimaryButton';

function QrCodeGraphic() {
  const blocks = [
    [0, 0], [1, 0], [2, 0], [4, 0], [6, 0], [7, 0], [8, 0],
    [0, 1], [2, 1], [5, 1], [6, 1], [8, 1],
    [0, 2], [1, 2], [2, 2], [4, 2], [6, 2], [7, 2], [8, 2],
    [3, 3], [5, 3], [7, 3],
    [0, 4], [2, 4], [4, 4], [6, 4], [8, 4],
    [1, 5], [3, 5], [5, 5], [7, 5],
    [0, 6], [1, 6], [2, 6], [4, 6], [6, 6], [8, 6],
    [0, 7], [2, 7], [5, 7], [7, 7],
    [0, 8], [1, 8], [2, 8], [3, 8], [6, 8], [8, 8],
  ];
  return (
    <Svg width={132} height={132} viewBox="0 0 90 90">
      <Rect width="90" height="90" rx="8" fill="#FFFFFF" />
      {blocks.map(([x, y], idx) => (
        <Rect
          key={idx}
          x={x * 9 + 5}
          y={y * 9 + 5}
          width="7.5"
          height="7.5"
          rx="1.5"
          fill="#120D26"
        />
      ))}
    </Svg>
  );
}

const PAYMENT_METHODS = [
  { id: 'Visa •••• 4242', icon: 'card-outline' },
  { id: 'Apple Pay', icon: 'logo-apple' },
  { id: 'MoMo Wallet', icon: 'wallet-outline' },
];

export function TicketCheckoutModal({
  visible,
  event,
  existingTicket = null,
  initialShowPass = false,
  onClose,
}) {
  const { bookTicket, cancelTicket, showToast } = useApp();
  const [qty, setQty] = useState(1);
  const [tier, setTier] = useState('Standard');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Visa •••• 4242');
  const [showPass, setShowPass] = useState(initialShowPass);
  const [createdTicket, setCreatedTicket] = useState(existingTicket);

  useEffect(() => {
    if (visible) {
      setShowPass(initialShowPass);
      setCreatedTicket(existingTicket);
      setQty(existingTicket?.quantity || 1);
      setTier(existingTicket?.tier || 'Standard');
      setPromoInput('');
      setPromoApplied(false);
    }
  }, [visible, initialShowPass, existingTicket]);

  if (!event) return null;

  const unitPrice = tier === 'VIP' ? event.price + 40 : event.price;
  const subtotal = unitPrice * qty;
  const discount = promoApplied ? Math.min(20, subtotal) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'EVENT20') {
      setPromoApplied(true);
      showToast('Promo code EVENT20 applied (-$20)!', 'pricetag');
    } else {
      showToast('Try promo code: EVENT20', 'information-circle', 'info');
    }
  };

  const handlePay = () => {
    const ticket = bookTicket({
      eventId: event.id,
      tier,
      quantity: qty,
      unitPrice,
      totalPaid: total,
      paymentMethod,
      promoApplied: promoApplied ? 'EVENT20' : null,
    });
    setCreatedTicket(ticket);
    setShowPass(true);
    showToast(`Ticket ${ticket.id} confirmed!`, 'ticket');
  };

  const handleCancelTicket = () => {
    if (createdTicket?.id) {
      cancelTicket(createdTicket.id);
    }
    onClose();
  };

  const displayTicket = createdTicket || {
    id: `TKT-${event.id}048`,
    tier,
    quantity: qty,
    totalPaid: total,
    paymentMethod,
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { maxHeight: '90%' }]}>
          <View style={styles.handle} />

          {!showPass ? (
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>Checkout Ticket</Text>
                <TouchableOpacity onPress={onClose} hitSlop={10}>
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              <Text style={styles.eventName}>{event.title}</Text>
              <Text style={styles.eventMeta}>
                {event.dateFormatted} • {event.venue}
              </Text>

              <Text style={styles.subHeading}>Ticket Type</Text>
              <View style={styles.tierRow}>
                {[
                  { id: 'Standard', perk: 'General Admission', price: event.price },
                  { id: 'VIP', perk: 'Front Row + Drink', price: event.price + 40 },
                ].map((t) => {
                  const active = tier === t.id;
                  return (
                    <TouchableOpacity
                      key={t.id}
                      activeOpacity={0.85}
                      onPress={() => setTier(t.id)}
                      style={[styles.tierCard, active && styles.tierCardActive]}
                    >
                      <Text style={[styles.tierTitle, active && styles.tierTitleActive]}>
                        {t.id} Pass
                      </Text>
                      <Text style={[styles.tierPerk, active && styles.tierPerkActive]}>
                        {t.perk}
                      </Text>
                      <Text style={[styles.tierPrice, active && styles.tierTitleActive]}>
                        ${t.price}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={styles.qtyRow}>
                <Text style={styles.subHeading}>Quantity</Text>
                <View style={styles.qtyControls}>
                  <TouchableOpacity
                    onPress={() => setQty((q) => Math.max(1, q - 1))}
                    style={styles.qtyBtn}
                  >
                    <Ionicons name="remove" size={18} color={COLORS.primary} />
                  </TouchableOpacity>
                  <Text style={styles.qtyValue}>{qty}</Text>
                  <TouchableOpacity
                    onPress={() => setQty((q) => Math.min(8, q + 1))}
                    style={styles.qtyBtn}
                  >
                    <Ionicons name="add" size={18} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.subHeading}>Promo Code (Hint: EVENT20)</Text>
              <View style={styles.promoRow}>
                <TextInput
                  style={styles.promoInput}
                  placeholder="Enter EVENT20 for $20 off"
                  placeholderTextColor="#9D9898"
                  autoCapitalize="characters"
                  value={promoInput}
                  onChangeText={setPromoInput}
                />
                <TouchableOpacity onPress={handleApplyPromo} style={styles.promoApplyBtn}>
                  <Text style={styles.promoApplyText}>
                    {promoApplied ? 'APPLIED' : 'APPLY'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.subHeading}>Payment Method</Text>
              <View style={styles.payRow}>
                {PAYMENT_METHODS.map((pm) => {
                  const active = paymentMethod === pm.id;
                  return (
                    <TouchableOpacity
                      key={pm.id}
                      onPress={() => setPaymentMethod(pm.id)}
                      style={[styles.payChip, active && styles.payChipActive]}
                    >
                      <Ionicons
                        name={pm.icon}
                        size={16}
                        color={active ? COLORS.white : COLORS.title}
                      />
                      <Text style={[styles.payText, active && { color: COLORS.white }]}>
                        {pm.id}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={styles.totalRow}>
                <View>
                  <Text style={styles.totalLabel}>
                    Total Payment {discount > 0 ? `(-$${discount} promo)` : ''}
                  </Text>
                  <Text style={styles.paySub}>{paymentMethod}</Text>
                </View>
                <Text style={styles.totalValue}>${total}</Text>
              </View>

              <PrimaryButton title={`CONFIRM & PAY $${total}`} onPress={handlePay} />
            </ScrollView>
          ) : (
            <View style={styles.passWrap}>
              <View style={styles.successBadge}>
                <Ionicons name="checkmark-circle" size={26} color="#29D697" />
                <Text style={styles.successTitle}>E-Ticket Confirmed</Text>
              </View>

              <View style={styles.ticketCard}>
                <View style={styles.ticketTopBadgeRow}>
                  <View style={styles.tierBadge}>
                    <Text style={styles.tierBadgeText}>
                      {displayTicket.tier.toUpperCase()} PASS
                    </Text>
                  </View>
                  <Text style={styles.ticketPaidText}>
                    {displayTicket.quantity}x • ${displayTicket.totalPaid}
                  </Text>
                </View>

                <Text style={styles.ticketEvent}>{event.title}</Text>
                <Text style={styles.ticketMeta}>
                  {event.dateFormatted} • {event.timeFormatted}
                </Text>
                <Text style={styles.ticketMeta}>{event.address}</Text>

                <View style={styles.gateRow}>
                  <View style={styles.gateCell}>
                    <Text style={styles.gateLabel}>GATE</Text>
                    <Text style={styles.gateVal}>B2</Text>
                  </View>
                  <View style={styles.gateCell}>
                    <Text style={styles.gateLabel}>SECTION</Text>
                    <Text style={styles.gateVal}>
                      {displayTicket.tier === 'VIP' ? 'VIP-A' : 'GEN-4'}
                    </Text>
                  </View>
                  <View style={styles.gateCell}>
                    <Text style={styles.gateLabel}>PAID VIA</Text>
                    <Text style={styles.gateVal}>
                      {displayTicket.paymentMethod.split(' ')[0]}
                    </Text>
                  </View>
                </View>

                <View style={styles.dashedLine} />

                <View style={styles.qrCenter}>
                  <QrCodeGraphic />
                  <Text style={styles.ticketCode}>{displayTicket.id}</Text>
                </View>
              </View>

              <PrimaryButton title="DONE" onPress={onClose} style={{ width: '100%' }} />
              {createdTicket?.id && (
                <TouchableOpacity onPress={handleCancelTicket} style={styles.cancelTicketBtn}>
                  <Text style={styles.cancelTicketText}>Cancel Booking & Refund</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const DEMO_FRIENDS = [
  { id: '1', name: 'Alex Lee', followers: '2k Followers', color: '#FFD6A5' },
  { id: '2', name: 'Micheal Ulasi', followers: '56 Followers', color: '#CAFFBF' },
  { id: '3', name: 'Cristofer', followers: '300 Followers', color: '#A0C4FF' },
  { id: '4', name: 'David Silbia', followers: '5k Followers', color: '#FFADAD' },
  { id: '5', name: 'Ashfak Sayem', followers: '402 Followers', color: '#BDB2FF' },
  { id: '6', name: 'Rocks Velkeinjen', followers: '893 Followers', color: '#FDFFB6' },
];

export function InviteFriendsModal({ visible, onClose }) {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(['1', '4']);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (visible) setSent(false);
  }, [visible]);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const list = DEMO_FRIENDS.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { maxHeight: '78%' }]}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Invite Friend</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.friendSearchBox}>
            <TextInput
              style={styles.friendSearchInput}
              placeholder="Search"
              placeholderTextColor="#9D9898"
              value={search}
              onChangeText={setSearch}
            />
            <Ionicons name="search" size={20} color={COLORS.primary} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={{ marginVertical: 10 }}>
            {list.map((friend) => {
              const checked = selected.includes(friend.id);
              return (
                <TouchableOpacity
                  key={friend.id}
                  activeOpacity={0.8}
                  onPress={() => toggle(friend.id)}
                  style={styles.friendRow}
                >
                  <View style={[styles.friendAvatar, { backgroundColor: friend.color }]}>
                    <Text style={styles.friendInitial}>{friend.name[0]}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.friendName}>{friend.name}</Text>
                    <Text style={styles.friendFollowers}>{friend.followers}</Text>
                  </View>
                  <View style={[styles.checkCircle, checked && styles.checkCircleActive]}>
                    <Ionicons
                      name="checkmark"
                      size={15}
                      color={checked ? COLORS.white : '#D4D4DC'}
                    />
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {sent ? (
            <View style={styles.sentSuccess}>
              <Ionicons name="checkmark-circle" size={20} color="#29D697" />
              <Text style={styles.sentSuccessText}>
                Invites sent! Promo code EVENT20 unlocked.
              </Text>
            </View>
          ) : null}

          <PrimaryButton
            title={sent ? 'DONE' : `INVITE (${selected.length})`}
            onPress={() => {
              if (sent) {
                onClose();
              } else {
                setSent(true);
                showToast(`Invited ${selected.length} friends!`, 'paper-plane');
              }
            }}
          />
        </View>
      </View>
    </Modal>
  );
}

export function NotificationsModal({ visible, onClose }) {
  const { notifications, markAllNotificationsRead } = useApp();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Notification</Text>
            <TouchableOpacity onPress={markAllNotificationsRead} hitSlop={10}>
              <Text style={styles.markReadLink}>Mark all read</Text>
            </TouchableOpacity>
          </View>

          <View style={{ gap: 12, marginBottom: 22 }}>
            {notifications.map((item) => (
              <View
                key={item.id}
                style={[styles.notifRow, !item.read && styles.notifUnread]}
              >
                <View style={[styles.notifIcon, { backgroundColor: `${item.color}18` }]}>
                  <Ionicons name={item.icon} size={20} color={item.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.notifTitle}>{item.title}</Text>
                  <Text style={styles.notifTime}>{item.time}</Text>
                </View>
                {!item.read && <View style={styles.unreadDot} />}
              </View>
            ))}
          </View>

          <PrimaryButton title="CLOSE" showArrow={false} onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

export function OrganizerModal({ visible, organizer, onClose }) {
  const { followedOrganizers, toggleFollow, events } = useApp();
  if (!organizer) return null;

  const isFollowing = followedOrganizers.includes(organizer.name);
  const hostedEvents = events.filter((e) => e.organizer.name === organizer.name);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Organizer Profile</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.orgCardHeader}>
            <Image source={organizer.avatar} style={styles.orgModalAvatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.orgModalName}>{organizer.name}</Text>
              <Text style={styles.orgModalRole}>{organizer.role}</Text>
              <Text style={styles.orgModalStats}>
                {organizer.eventsHosted || hostedEvents.length} Events •{' '}
                {(organizer.followers || 850) + (isFollowing ? 1 : 0)} Followers
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => toggleFollow(organizer.name)}
              style={[styles.orgFollowBtn, isFollowing && styles.orgFollowingBtn]}
            >
              <Text style={[styles.orgFollowText, isFollowing && { color: '#FFF' }]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.orgBio}>{organizer.bio}</Text>
          <Text style={styles.subHeading}>Hosted Events ({hostedEvents.length})</Text>
          {hostedEvents.slice(0, 3).map((ev) => (
            <View key={ev.id} style={styles.hostedItem}>
              <Ionicons name="calendar-outline" size={16} color={COLORS.primary} />
              <Text numberOfLines={1} style={styles.hostedItemText}>
                {ev.title}
              </Text>
              <Text style={styles.hostedItemPrice}>${ev.price}</Text>
            </View>
          ))}

          <PrimaryButton
            title="CLOSE"
            showArrow={false}
            onPress={onClose}
            style={{ marginTop: 16 }}
          />
        </View>
      </View>
    </Modal>
  );
}

const INTEREST_OPTIONS = ['Music', 'Art', 'Food', 'Sports', 'Tech', 'Theater'];

export function EditProfileModal({ visible, onClose }) {
  const { user, setUser, showToast } = useApp();
  const [name, setName] = useState(user.name);
  const [location, setLocation] = useState(user.location);
  const [bio, setBio] = useState(user.bio);
  const [interests, setInterests] = useState(user.interests || ['Music', 'Art']);

  useEffect(() => {
    if (visible) {
      setName(user.name);
      setLocation(user.location);
      setBio(user.bio);
      setInterests(user.interests || ['Music', 'Art']);
    }
  }, [visible, user]);

  const toggleInterest = (tag) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = () => {
    setUser((prev) => ({
      ...prev,
      name: name.trim() || prev.name,
      location: location.trim() || prev.location,
      bio: bio.trim() || prev.bio,
      interests,
    }));
    showToast('Profile updated!', 'checkmark-circle');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { maxHeight: '85%' }]}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.subHeading}>Full Name</Text>
            <TextInput style={styles.fieldInput} value={name} onChangeText={setName} />

            <Text style={styles.subHeading}>City / Location</Text>
            <TextInput style={styles.fieldInput} value={location} onChangeText={setLocation} />

            <Text style={styles.subHeading}>About Me</Text>
            <TextInput
              style={[styles.fieldInput, { height: 82, textAlignVertical: 'top', paddingTop: 10 }]}
              multiline
              value={bio}
              onChangeText={setBio}
            />

            <Text style={styles.subHeading}>Interests</Text>
            <View style={styles.tagsWrap}>
              {INTEREST_OPTIONS.map((tag) => {
                const active = interests.includes(tag);
                return (
                  <TouchableOpacity
                    key={tag}
                    onPress={() => toggleInterest(tag)}
                    style={[styles.interestChip, active && styles.interestChipActive]}
                  >
                    <Text style={[styles.interestText, active && { color: COLORS.white }]}>
                      {tag}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <PrimaryButton title="SAVE CHANGES" onPress={handleSave} style={{ marginTop: 18 }} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

export function DrawerInfoModal({ section, onClose }) {
  const {
    messages,
    sendMessage,
    settings,
    setSettings,
    user,
    setUser,
    showToast,
    resetDemoData,
  } = useApp();
  const [chatInput, setChatInput] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSent(false);
    setContactMsg('');
    setChatInput('');
  }, [section]);

  if (!section) return null;

  const titles = {
    message: 'Organizer Chat',
    contact: 'Contact Us',
    settings: 'Settings',
    help: 'Helps & FAQs',
    upgrade: 'EventHub Pro',
  };

  return (
    <Modal visible={!!section} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { maxHeight: '82%' }]}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>{titles[section] || 'EventHub'}</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          {section === 'upgrade' && (
            <View style={{ gap: 12, marginBottom: 20 }}>
              <View style={styles.proBanner}>
                <MaterialCommunityIcons name="crown" size={32} color="#00C7E6" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.proTitle}>
                    {user.isPro ? 'EventHub Pro Active!' : 'VIP Access & Zero Booking Fees'}
                  </Text>
                  <Text style={styles.proSub}>$9.99/month • Cancel anytime</Text>
                </View>
              </View>
              <Text style={styles.bodyCopy}>
                • Early access to sold-out concerts & festivals{'\n'}
                • Instant QR ticket transfers with friends{'\n'}
                • Priority front-row seat selection
              </Text>
              <PrimaryButton
                title={user.isPro ? 'PRO ACTIVE' : 'ACTIVATE PRO TRIAL'}
                showArrow={false}
                onPress={() => {
                  setUser((p) => ({ ...p, isPro: true }));
                  showToast('Welcome to EventHub Pro!', 'crown');
                  onClose();
                }}
              />
            </View>
          )}

          {section === 'settings' && (
            <View style={{ gap: 14, marginBottom: 16 }}>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Event Reminders (Push)</Text>
                <Switch
                  value={settings.pushNotifications}
                  onValueChange={(v) =>
                    setSettings((s) => ({ ...s, pushNotifications: v }))
                  }
                  trackColor={{ false: '#D6D6E0', true: COLORS.primary }}
                />
              </View>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Weekly Digest Emails</Text>
                <Switch
                  value={settings.emailDigest}
                  onValueChange={(v) => setSettings((s) => ({ ...s, emailDigest: v }))}
                  trackColor={{ false: '#D6D6E0', true: COLORS.primary }}
                />
              </View>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Nearby Location Services</Text>
                <Switch
                  value={settings.locationServices}
                  onValueChange={(v) =>
                    setSettings((s) => ({ ...s, locationServices: v }))
                  }
                  trackColor={{ false: '#D6D6E0', true: COLORS.primary }}
                />
              </View>

              <TouchableOpacity
                onPress={() => {
                  resetDemoData();
                  onClose();
                }}
                style={styles.resetDemoBtn}
              >
                <Ionicons name="refresh" size={16} color={COLORS.red} />
                <Text style={styles.resetDemoText}>Reset Demo Data</Text>
              </TouchableOpacity>

              <PrimaryButton title="DONE" showArrow={false} onPress={onClose} />
            </View>
          )}

          {section === 'help' && (
            <View style={{ gap: 12, marginBottom: 18 }}>
              <View style={styles.faqCard}>
                <Text style={styles.faqQ}>How do I use my booked ticket?</Text>
                <Text style={styles.faqA}>
                  Open the Events tab and tap any booked event to display your QR E-Ticket at the venue entrance.
                </Text>
              </View>
              <View style={styles.faqCard}>
                <Text style={styles.faqQ}>How do I get the $20 ticket discount?</Text>
                <Text style={styles.faqA}>
                  Enter promo code EVENT20 at checkout or invite friends via the Home banner!
                </Text>
              </View>
              <PrimaryButton title="GOT IT" showArrow={false} onPress={onClose} />
            </View>
          )}

          {section === 'message' && (
            <View style={{ gap: 10 }}>
              <ScrollView style={styles.chatBox} showsVerticalScrollIndicator={false}>
                {messages.map((m) => (
                  <View
                    key={m.id}
                    style={[
                      styles.chatBubble,
                      m.fromMe ? styles.chatBubbleMe : styles.chatBubbleOther,
                    ]}
                  >
                    <Text style={[styles.chatText, m.fromMe && { color: COLORS.white }]}>
                      {m.text}
                    </Text>
                    <Text
                      style={[
                        styles.chatTime,
                        m.fromMe && { color: 'rgba(255,255,255,0.75)' },
                      ]}
                    >
                      {m.time}
                    </Text>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.chatInputRow}>
                <TextInput
                  style={styles.chatTextInput}
                  placeholder="Message organizer..."
                  placeholderTextColor="#9D9898"
                  value={chatInput}
                  onChangeText={setChatInput}
                />
                <TouchableOpacity
                  onPress={() => {
                    sendMessage(chatInput);
                    setChatInput('');
                  }}
                  style={styles.chatSendBtn}
                >
                  <Ionicons name="send" size={18} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {section === 'contact' && (
            <View style={{ gap: 12, marginBottom: 14 }}>
              <TextInput
                style={styles.contactInput}
                placeholder="Write your message to EventHub Support..."
                placeholderTextColor="#9D9898"
                multiline
                value={contactMsg}
                onChangeText={setContactMsg}
              />
              {sent && (
                <Text style={styles.sentSuccessText}>
                  Support ticket submitted! We will reply shortly.
                </Text>
              )}
              <PrimaryButton
                title={sent ? 'DONE' : 'SEND MESSAGE'}
                showArrow={false}
                onPress={() => {
                  if (!sent) {
                    setSent(true);
                    showToast('Support message sent!', 'mail');
                  } else {
                    onClose();
                  }
                }}
              />
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.55)',
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 26,
  },
  handle: {
    alignSelf: 'center',
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6D6DC',
    marginBottom: 14,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.title,
  },
  markReadLink: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  eventName: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.title,
  },
  eventMeta: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 16,
  },
  subHeading: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.title,
    marginBottom: 8,
  },
  tierRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  tierCard: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    backgroundColor: COLORS.white,
  },
  tierCardActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tierTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.title,
  },
  tierPerk: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  tierPerkActive: {
    color: 'rgba(255,255,255,0.8)',
  },
  tierPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 6,
  },
  tierTitleActive: {
    color: COLORS.white,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
  },
  promoRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  promoInput: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    fontSize: 13,
    color: COLORS.title,
  },
  promoApplyBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoApplyText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  payRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  payChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  payChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  payText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.title,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    marginBottom: 14,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.title,
  },
  paySub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.primary,
  },
  passWrap: {
    alignItems: 'center',
  },
  successBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.title,
  },
  ticketCard: {
    width: '100%',
    backgroundColor: '#F7F8FF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E1E5FF',
  },
  ticketTopBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tierBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tierBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  ticketPaidText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.title,
  },
  ticketEvent: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.title,
    marginBottom: 4,
  },
  ticketMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  gateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 10,
  },
  gateCell: {
    alignItems: 'center',
    flex: 1,
  },
  gateLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  gateVal: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.title,
    marginTop: 2,
  },
  dashedLine: {
    borderBottomWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C5CAFA',
    marginVertical: 14,
  },
  qrCenter: {
    alignItems: 'center',
    gap: 8,
  },
  ticketCode: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.8,
  },
  cancelTicketBtn: {
    marginTop: 12,
    paddingVertical: 6,
  },
  cancelTicketText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.red,
  },
  friendSearchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 6,
  },
  friendSearchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.title,
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 12,
  },
  friendAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  friendInitial: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
  },
  friendName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.title,
  },
  friendFollowers: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F1F1F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleActive: {
    backgroundColor: COLORS.primary,
  },
  sentSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 12,
  },
  sentSuccessText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#199A6A',
  },
  notifRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#FAFAFC',
    padding: 12,
    borderRadius: 14,
  },
  notifUnread: {
    backgroundColor: '#F3F5FF',
  },
  notifIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.title,
    lineHeight: 20,
  },
  notifTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  orgCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  orgModalAvatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
  },
  orgModalName: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
  },
  orgModalRole: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  orgModalStats: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 3,
  },
  orgFollowBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  orgFollowingBtn: {
    backgroundColor: COLORS.primary,
  },
  orgFollowText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  orgBio: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  hostedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FAFAFC',
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
  },
  hostedItemText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.title,
  },
  hostedItemPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  fieldInput: {
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    fontSize: 14,
    color: COLORS.title,
    marginBottom: 14,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: COLORS.primarySoft,
  },
  interestChipActive: {
    backgroundColor: COLORS.primary,
  },
  interestText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
  proBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#E7FCFF',
    padding: 14,
    borderRadius: 14,
  },
  proTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.title,
  },
  proSub: {
    fontSize: 13,
    color: '#009FB5',
    marginTop: 2,
  },
  bodyCopy: {
    fontSize: 14,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.title,
  },
  resetDemoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#FFF2F2',
    marginTop: 4,
  },
  resetDemoText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.red,
  },
  faqCard: {
    backgroundColor: '#F7F8FC',
    borderRadius: 14,
    padding: 14,
  },
  faqQ: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.title,
    marginBottom: 4,
  },
  faqA: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  chatBox: {
    maxHeight: 230,
    marginBottom: 8,
  },
  chatBubble: {
    maxWidth: '82%',
    padding: 11,
    borderRadius: 14,
    marginBottom: 8,
  },
  chatBubbleOther: {
    alignSelf: 'flex-start',
    backgroundColor: '#F2F3F9',
  },
  chatBubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.primary,
  },
  chatText: {
    fontSize: 13,
    color: COLORS.title,
    lineHeight: 19,
  },
  chatTime: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  chatInputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  chatTextInput: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    fontSize: 14,
    color: COLORS.title,
  },
  chatSendBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInput: {
    height: 96,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    padding: 14,
    textAlignVertical: 'top',
    fontSize: 14,
    color: COLORS.title,
  },
});
