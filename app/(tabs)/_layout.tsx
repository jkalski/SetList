import { Tabs } from 'expo-router'
import { View, Text, StyleSheet, Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

function TabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets()

  const tabs = [
    { name: 'index', icon: '⌂', label: 'Home' },
    { name: 'search', icon: '⌕', label: 'Search' },
    { name: 'log', icon: '+', label: 'Log Set', isFab: true },
    { name: 'artists', icon: '♪', label: 'Artists' },
    { name: 'profile', icon: '◎', label: 'Profile' },
  ]

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: Math.max(insets.bottom - 6, 8),
        },
      ]}
    >
      {state.routes.map((route: any, index: number) => {
        const tab = tabs[index]
        const isFocused = state.index === index

        return (
          <Pressable
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tab}
          >
            {tab.isFab ? (
              <View style={styles.fab}>
                <Text style={styles.fabIcon}>+</Text>
              </View>
            ) : (
              <>
                <Text style={[styles.icon, isFocused && styles.iconActive]}>
                  {tab.icon}
                </Text>
                <Text style={[styles.label, isFocused && styles.labelActive]}>
                  {tab.label}
                </Text>
              </>
            )}
          </Pressable>
        )
      })}
    </View>
  )
}

export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />}>
      <Tabs.Screen name="index" options={{ title: 'Home', headerShown: false }} />
      <Tabs.Screen name="search" options={{ title: 'Search', headerShown: false }} />
      <Tabs.Screen name="log" options={{ title: 'Log Set', headerShown: false }} />
      <Tabs.Screen name="artists" options={{ title: 'Artists', headerShown: false }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', headerShown: false }} />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(8,8,8,0.97)',
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(255,255,255,0.08)',
    height: 88,
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 4,
  },
  icon: {
    fontSize: 30,
    color: 'rgba(255,255,255,0.35)',
    lineHeight: 30,
  },
  iconActive: {
    color: '#ffffff',
  },
  label: {
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    fontWeight: '600',
    color: 'rgba(255,255,255,0.35)',
  },
  labelActive: {
    color: '#E8FF47',
  },
  fab: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#E8FF47',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -18,
    shadowColor: '#E8FF47',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  fabIcon: {
    fontSize: 30,
    color: '#000',
    fontWeight: '700',
    lineHeight: 32,
  },
})
