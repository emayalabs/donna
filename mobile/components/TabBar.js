import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useApp } from '../context/AppContext';
import TabButton from './TabButton';

export default function TabBar({ state, descriptors, navigation }) {
  const { colors } = useApp();

  return (
    <View style={styles.wrapper}>
      <View style={[styles.tabBar, { backgroundColor: colors.base200 }]}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          const getIconName = (name) => {
            switch (name) {
              case 'Home':      return 'sparkles';
              case 'Tasks':     return 'layers';
              case 'Connectors':return 'flash';
              case 'Profile':   return 'person';
              default:          return 'alert-circle';
            }
          };

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <TabButton
              key={route.key}
              label={route.name === 'Home' ? 'Donna' : label}
              iconName={getIconName(route.name)}
              isActive={isFocused}
              onPress={onPress}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 16,
    backgroundColor: 'transparent',
  },
  tabBar: {
    width: '80%',
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: 32,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
});
