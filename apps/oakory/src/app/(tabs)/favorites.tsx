import { ScrollView } from 'react-native';
import { Heart } from 'lucide-react-native';
import { Grid } from '@/components/products';
import { Page, Header, ui, Empty } from '@/components/ui';
import { useShop } from '@/lib/shop';
import { byId } from '@/lib/catalog';
export default function Favorites() {
  const { favorites } = useShop();
  return (
    <Page>
      <Header
        title="Favorites"
        root
        sub={
          favorites.length
            ? favorites.length + (favorites.length === 1 ? ' saved piece' : ' saved pieces')
            : undefined
        }
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={ui.section}
        showsVerticalScrollIndicator={false}
      >
        {favorites.length ? (
          <Grid items={favorites.map((id) => byId[id])} />
        ) : (
          <Empty
            icon={Heart}
            title="Your saved pieces"
            detail="Tap the heart on a chair, table or lamp to save it here."
          />
        )}
      </ScrollView>
    </Page>
  );
}
