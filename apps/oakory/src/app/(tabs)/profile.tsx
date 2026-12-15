import { textSize, space, dim, radius, textLeading } from '@/components/theme';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import {
  CircleHelp,
  LogOut,
  LogIn,
  RotateCcw,
  CreditCard,
  Heart,
  MapPin,
  Package,
  UserRound,
} from 'lucide-react-native';
import { ui, c, T, Page, Header, Row, Button, Sheet } from '@/components/ui';
import { AccountEditor, type Editor } from '@/components/account';
import { useShop } from '@/lib/shop';
import { initial } from '@/lib/purchase';
export default function Profile() {
  const { profile, method, orders, favorites, update, toast, session, clear } = useShop();
  const guest = session === 'guest';
  function returnToSignIn() {
    clear();
    update({ session: null });
  }
  const [confirm, setConfirm] = useState(false);
  const [editing, setEditing] = useState<Editor>();
  return (
    <Page>
      <Header title="Profile" root />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={ui.section}
        showsVerticalScrollIndicator={false}
      >
        <View style={[ui.row, { gap: space.md, paddingVertical: space.sm }]}>
          <View
            style={[
              ui.center,
              {
                width: dim.avatar,
                height: dim.avatar,
                borderRadius: radius.round,
                backgroundColor: c.green,
              },
            ]}
          >
            {guest ? (
              <UserRound color={c.white} size={dim.status} />
            ) : (
              <T size={textSize.section} weight="semi" color={c.white}>
                {profile.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()}
              </T>
            )}
          </View>
          <View style={[ui.grow, { gap: space.xs }]}>
            <T weight="bold" size={textSize.section}>
              {guest ? 'Guest' : profile.name}
            </T>
            <T size={textSize.meta} color={c.muted}>
              {guest ? 'Shopping on this device' : session + ' · Demo account'}
            </T>
          </View>
        </View>
        {guest && <Button title="Sign in" icon={LogIn} onPress={returnToSignIn} />}
        <View style={[ui.box, { gap: space.tight, paddingVertical: space.xs }]}>
          <Row
            icon={Package}
            title={'My orders (' + orders.length + ')'}
            onPress={() => router.navigate('/orders')}
          />
          <View style={ui.line} />
          <Row
            icon={Heart}
            title={'Favorites (' + favorites.length + ')'}
            onPress={() => router.navigate('/favorites')}
          />
        </View>
        <View style={[ui.box, { gap: space.tight, paddingVertical: space.xs }]}>
          <Row
            icon={UserRound}
            title="Profile details"
            note={guest ? profile.phone : profile.email + '\n' + profile.phone}
            onPress={() => setEditing('Profile details')}
          />
          <View style={ui.line} />
          <Row
            icon={MapPin}
            title="Delivery address"
            note={profile.street + '\n' + profile.city}
            onPress={() => setEditing('Delivery address')}
          />
          <View style={ui.line} />
          <Row
            icon={CreditCard}
            title="Payment method"
            note={method}
            onPress={() => setEditing('Payment method')}
          />
        </View>
        <View style={{ paddingHorizontal: space.lg }}>
          {!guest && (
            <Row
              icon={LogOut}
              title="Sign out"
              note="Your demo data stays on this device."
              onPress={returnToSignIn}
            />
          )}
          <Row icon={CircleHelp} title="Help & returns" onPress={() => router.push('/help')} />
        </View>
        <View style={{ gap: space.xs, alignItems: 'stretch' }}>
          <Row
            title="Reset demo store"
            icon={RotateCcw}
            onPress={() => setConfirm(true)}
            style={{ paddingHorizontal: space.lg }}
          />
          <T size={textSize.small} style={{ textAlign: 'center' }} color={c.muted}>
            Oakory · Demo store
          </T>
        </View>
        <Sheet title="Reset the demo?" visible={confirm} close={() => setConfirm(false)}>
          <T color={c.muted} style={{ lineHeight: textLeading.body }}>
            Restore the sample cart, orders and profile? This also clears your saved changes and searches
            on this device and returns you to sign-in.
          </T>
          <Button
            outline
            danger
            title="Reset demo"
            onPress={() => {
              update(initial());
              setConfirm(false);
              toast('Demo store restored');
            }}
          />
          <Button title="Keep my changes" onPress={() => setConfirm(false)} />
        </Sheet>
      </ScrollView>
      {editing && <AccountEditor mode={editing} close={() => setEditing(undefined)} />}
    </Page>
  );
}
