import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import TabButton from './TabButton';

export default function TabBar({ state, descriptors, navigation }) {
  const { colors, isAISpeaking } = useApp();
  const glowOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isAISpeaking) {
      Animated.timing(glowOpacity, {
        toValue: 0.8,
        duration: 400,
        useNativeDriver: true,
      }).start(() => {
        Animated.loop(
          Animated.sequence([
            Animated.timing(glowOpacity, { toValue: 0.6, duration: 800, useNativeDriver: true }),
            Animated.timing(glowOpacity, { toValue: 0.8, duration: 800, useNativeDriver: true }),
          ])
        ).start();
      });
    } else {
      glowOpacity.stopAnimation();
      Animated.timing(glowOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isAISpeaking]);

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[styles.glowLayer, { opacity: glowOpacity }]}
        pointerEvents="none"
      >
        <LinearGradient
          colors={['rgba(139, 92, 246, 0.6)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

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
    overflow: 'visible',
  },
  glowLayer: {
    position: 'absolute',
    left: '5%',
    right: '5%',
    bottom: 16,
    height: 120,
    borderRadius: 32,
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
