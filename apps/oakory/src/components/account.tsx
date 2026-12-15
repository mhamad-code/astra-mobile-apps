import { textSize, space } from '@/components/theme';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { CreditCard, Wallet } from 'lucide-react-native';
import { methods, type Profile } from '@/lib/purchase';
import { useShop } from '@/lib/shop';
import { c, ui, T, Row, Button, Sheet } from './ui';
export type Editor = 'Profile details' | 'Delivery address' | 'Payment method';
const fields: Record<keyof Profile, string> = {
  name: 'Full name',
  email: 'Email address',
  phone: 'Phone number',
  street: 'Street and unit',
  city: 'City, state and ZIP code',
};
export function AccountEditor({ mode, close }: { mode: Editor; close: () => void }) {
  const { profile, method, update } = useShop();
  const [form, setForm] = useState(profile);
  const [error, setError] = useState<{ field: keyof Profile; message: string }>();
  const [selected, setSelected] = useState(method);
  const payment = mode === 'Payment method';
  const keys: (keyof Profile)[] =
    mode === 'Profile details' ? ['name', 'email', 'phone'] : ['name', 'phone', 'street', 'city'];
  function save() {
    if (payment) update({ method: selected });
    else {
      const next = { ...form };
      for (const key of keys) {
        next[key] = next[key].trim();
        if (!next[key])
          return setError({ field: key, message: 'Enter your ' + fields[key].toLowerCase() + '.' });
      }
      if (next.phone.replace(/\D/g, '').length < 7)
        return setError({ field: 'phone', message: 'Enter at least seven digits.' });
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(next.email))
        return setError({ field: 'email', message: 'Enter an email address like name@example.com.' });
      update({ profile: next });
    }
    close();
  }
  return (
    <Sheet visible title={mode} close={close} footer={<Button title="Save changes" onPress={save} />}>
      {payment ? (
        <View>
          {methods.map((m, i) => (
            <Row
              key={m}
              title={m}
              selected={selected === m}
              icon={i === 2 ? Wallet : CreditCard}
              onPress={() => setSelected(m)}
            />
          ))}
        </View>
      ) : (
        keys.map((key) => (
          <View key={key} style={{ gap: space.sm }}>
            <T size={textSize.meta} weight="semi">
              {fields[key]}
            </T>
            <TextInput
              style={[ui.field, error?.field === key && { borderColor: c.red }]}
              accessibilityLabel={fields[key]}
              value={form[key]}
              onChangeText={(v) => {
                if (error?.field === key) setError(undefined);
                setForm({ ...form, [key]: v });
              }}
              keyboardType={
                key === 'email' ? 'email-address' : key === 'phone' ? 'phone-pad' : 'default'
              }
              autoCapitalize={key === 'email' ? 'none' : 'words'}
              autoCorrect={false}
              maxLength={90}
            />
            {error?.field === key && (
              <T accessibilityLiveRegion="polite" color={c.red} size={textSize.meta}>
                {error.message}
              </T>
            )}
          </View>
        ))
      )}

      <T color={c.muted} size={textSize.small}>
        {payment
          ? 'Sample payment methods only. No charges will be made.'
          : 'Use sample details for this demo. Changes are saved on this device.'}
      </T>
    </Sheet>
  );
}
