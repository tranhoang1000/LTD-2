import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Switch,
  StyleSheet,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Rect } from 'react-native-svg';
import { COLORS, SHADOWS } from '../constants/theme';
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

export function TicketCheckoutModal({
  visible,
  event,
  initialShowPass = false,
  onClose,
  onConfirmBook,
}) {
  const [qty, setQty] = useState(1);
  const [tier, setTier] = useState('Standard');
  const [showPass, setShowPass] = useState(initialShowPass);

  useEffect(() => {
    if (visible) {
      setShowPass(initialShowPass);
      setQty(1);
      setTier('Standard');
    }
  }, [visible, initialShowPass]);

  if (!event) return null;

  const unitPrice = tier === 'VIP' ? event.price + 40 : event.price;
  const total = unitPrice * qty;

  const handlePay = () => {
    onConfirmBook?.(event.id);
    setShowPass(true);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />

          {!showPass ? (
            <>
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
                {['Standard', 'VIP'].map((t) => {
                  const active = tier === t;
                  const p = t === 'VIP' ? event.price + 40 : event.price;
                  return (
                    <TouchableOpacity
                      key={t}
                      activeOpacity={0.85}
                      onPress={() => setTier(t)}
                      style={[styles.tierCard, active && styles.tierCardActive]}
                    >
                      <Text style={[styles.tierTitle, active && styles.tierTitleActive]}>
                        {t} Pass
                      </Text>
                      <Text style={[styles.tierPrice, active && styles.tierTitleActive]}>
                        ${p}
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

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total Payment</Text>
                <Text style={styles.totalValue}>${total}</Text>
              </View>

              <PrimaryButton title={`CONFIRM & PAY $${total}`} onPress={handlePay} />
            </>
          ) : (
            <View style={styles.passWrap}>
              <View style={styles.successBadge}>
                <Ionicons name="checkmark-circle" size={26} color="#29D697" />
                <Text style={styles.successTitle}>E-Ticket Confirmed</Text>
              </View>

              <View style={styles.ticketCard}>
                <Text style={styles.ticketEvent}>{event.title}</Text>
                <Text style={styles.ticketMeta}>
                  {event.dateFormatted} • {event.timeFormatted}
                </Text>
                <Text style={styles.ticketMeta}>{event.address}</Text>

                <View style={styles.dashedLine} />

                <View style={styles.qrCenter}>
                  <QrCodeGraphic />
                  <Text style={styles.ticketCode}>
                    PASS #{event.id}048-{tier.toUpperCase()} • {qty}x TICKET
                  </Text>
                </View>
              </View>

              <PrimaryButton title="DONE" onPress={onClose} style={{ width: '100%' }} />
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
                Invites sent to {selected.length} friends!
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
              }
            }}
          />
        </View>
      </View>
    </Modal>
  );
}

const NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'David Silbia invited you to Jo Malone London',
    time: 'Just now',
    icon: 'mail-open-outline',
    color: '#5669FF',
  },
  {
    id: 'n2',
    title: 'International Band Music Concert starts in 2 days',
    time: '2 hrs ago',
    icon: 'musical-notes-outline',
    color: '#F59762',
  },
  {
    id: 'n3',
    title: 'Your $20 referral voucher has been unlocked!',
    time: 'Yesterday',
    icon: 'gift-outline',
    color: '#29D697',
  },
];

export function NotificationsModal({ visible, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Notification</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={{ gap: 14, marginBottom: 22 }}>
            {NOTIFICATIONS.map((item) => (
              <View key={item.id} style={styles.notifRow}>
                <View style={[styles.notifIcon, { backgroundColor: `${item.color}18` }]}>
                  <Ionicons name={item.icon} size={20} color={item.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.notifTitle}>{item.title}</Text>
                  <Text style={styles.notifTime}>{item.time}</Text>
                </View>
              </View>
            ))}
          </View>

          <PrimaryButton title="CLOSE" showArrow={false} onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

export function DrawerInfoModal({ section, onClose }) {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [contactMsg, setContactMsg] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSent(false);
    setContactMsg('');
  }, [section]);

  if (!section) return null;

  const titles = {
    message: 'Messages',
    contact: 'Contact Us',
    settings: 'Settings',
    help: 'Helps & FAQs',
    upgrade: 'EventHub Pro',
  };

  return (
    <Modal visible={!!section} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={styles.sheet}>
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
                  <Text style={styles.proTitle}>VIP Access & Zero Booking Fees</Text>
                  <Text style={styles.proSub}>$9.99/month • Cancel anytime</Text>
                </View>
              </View>
              <Text style={styles.bodyCopy}>
                • Early access to sold-out concerts & festivals{'\n'}
                • Instant QR ticket transfers with friends{'\n'}
                • Priority front-row seat selection
              </Text>
            </View>
          )}

          {section === 'settings' && (
            <View style={{ gap: 16, marginBottom: 24 }}>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Event Reminders (Push)</Text>
                <Switch
                  value={pushEnabled}
                  onValueChange={setPushEnabled}
                  trackColor={{ false: '#D6D6E0', true: COLORS.primary }}
                />
              </View>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Weekly Digest Emails</Text>
                <Switch
                  value={emailEnabled}
                  onValueChange={setEmailEnabled}
                  trackColor={{ false: '#D6D6E0', true: COLORS.primary }}
                />
              </View>
            </View>
          )}

          {section === 'help' && (
            <View style={{ gap: 12, marginBottom: 22 }}>
              <View style={styles.faqCard}>
                <Text style={styles.faqQ}>How do I use my booked ticket?</Text>
                <Text style={styles.faqA}>
                  Open the Events tab and tap any booked event to display your QR E-Ticket at the venue entrance.
                </Text>
              </View>
              <View style={styles.faqCard}>
                <Text style={styles.faqQ}>Can I invite friends for $20 credit?</Text>
                <Text style={styles.faqA}>
                  Yes! Tap Invite on the Home banner or Event Details page to share with friends.
                </Text>
              </View>
            </View>
          )}

          {section === 'message' && (
            <View style={{ gap: 12, marginBottom: 22 }}>
              <View style={styles.notifRow}>
                <View style={[styles.notifIcon, { backgroundColor: '#EEF0FF' }]}>
                  <Ionicons name="chatbubble" size={18} color={COLORS.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.notifTitle}>Ashfak Sayem (Organizer)</Text>
                  <Text style={styles.notifTime}>
                    Gates open at 3:30 PM — bring your digital QR pass!
                  </Text>
                </View>
              </View>
            </View>
          )}

          {section === 'contact' && (
            <View style={{ gap: 12, marginBottom: 22 }}>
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
            </View>
          )}

          <PrimaryButton
            title={
              section === 'contact' && !sent
                ? 'SEND MESSAGE'
                : section === 'upgrade'
                ? 'ACTIVATE PRO TRIAL'
                : 'DONE'
            }
            showArrow={false}
            onPress={() => {
              if (section === 'contact' && !sent) {
                setSent(true);
              } else {
                onClose();
              }
            }}
          />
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
    paddingBottom: 28,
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
  eventName: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.title,
  },
  eventMeta: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 18,
  },
  subHeading: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.title,
    marginBottom: 10,
  },
  tierRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  tierCard: {
    flex: 1,
    padding: 14,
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
    fontWeight: '600',
    color: COLORS.title,
  },
  tierPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 4,
  },
  tierTitleActive: {
    color: COLORS.white,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.title,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 15,
    color: COLORS.textSecondary,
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
    marginBottom: 14,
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
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E1E5FF',
  },
  ticketEvent: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.title,
    marginBottom: 6,
  },
  ticketMeta: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  dashedLine: {
    borderBottomWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C5CAFA',
    marginVertical: 16,
  },
  qrCenter: {
    alignItems: 'center',
    gap: 10,
  },
  ticketCode: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.6,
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
    paddingVertical: 6,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.title,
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
