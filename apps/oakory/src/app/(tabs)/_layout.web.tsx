import { tracking, textSize, space, dim, glyph } from '@/components/theme';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { House, LayoutGrid, Heart, ShoppingBag, UserRound } from 'lucide-react-native';
import { c, f } from '@/components/ui';
const tabs = [
  ['index', 'Home', House],
  ['categories', 'Categories', LayoutGrid],
  ['favorites', 'Favorites', Heart],
  ['orders', 'Orders', ShoppingBag],
  ['profile', 'Profile', UserRound],
] as const;
export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: c.green,
        tabBarInactiveTintColor: c.ink,
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: {
          backgroundColor: c.paper,
          height: dim.bar + Math.max(space.md, bottom),
          paddingTop: space.sm,
          paddingBottom: Math.max(space.md, bottom),
          borderTopColor: c.line,
          borderTopWidth: 0.75,
        },
        sceneStyle: { backgroundColor: c.bg },
      }}
    >
      {tabs.map(([name, title, Icon]) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarLabelStyle: {
              fontSize: textSize.caption,
              fontFamily: f.semi,
              marginTop: space.tight,
              letterSpacing: tracking.body,
            },
            tabBarIcon: ({ color, focused }) => (
              <Icon
                size={glyph.nav}
                color={color}
                fill={focused ? color : 'transparent'}
                strokeWidth={focused ? 2 : 1.7}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
