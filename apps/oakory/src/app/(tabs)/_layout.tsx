import { NativeTabs } from 'expo-router/native-tabs';
import { c } from '@/components/ui';

const tabs = [
  ['index', 'Home', 'house', 'house.fill', 'home'],
  ['categories', 'Categories', 'square.grid.2x2', 'square.grid.2x2.fill', 'grid_view'],
  ['favorites', 'Favorites', 'heart', 'heart.fill', 'favorite'],
  ['orders', 'Orders', 'bag', 'bag.fill', 'shopping_bag'],
  ['profile', 'Profile', 'person', 'person.fill', 'person'],
] as const;

// Let UIKit supply the glass material and manage the selection transition.
export default function TabLayout() {
  return (
    <NativeTabs tintColor={c.green} indicatorColor={c.pale}>
      {tabs.map(([name, label, normal, selected, md]) => (
        <NativeTabs.Trigger name={name} key={name}>
          <NativeTabs.Trigger.Icon sf={{ default: normal, selected }} md={md} />
          <NativeTabs.Trigger.Label>{label}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
