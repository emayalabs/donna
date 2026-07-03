import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import Ionicons from "@expo/vector-icons/Ionicons";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { LiveKitRoom } from "@livekit/react-native";

// App Context and Providers
import { AppProvider, useApp } from "./context/AppContext";
import { LIVEKIT_URL, fetchToken } from "./config/livekit";

// Decoupled Nav components & Screen pages
import TabBar from "./components/TabBar";
import HomeScreen from "./screens/HomeScreen";
import TasksScreen from "./screens/TasksScreen";
import ConnectorsScreen from "./screens/ConnectorsScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Tab = createBottomTabNavigator();

function AppContent() {
  const { colors, themeName } = useApp();
  const [token, setToken] = useState(null);
  const [connectError, setConnectError] = useState(null);

  // Audio session lifecycle is managed automatically by registerGlobals()
  // (called in index.js), which sets up setupIOSAudioManagement(). Calling
  // startAudioSession() manually here races with that and starts the session
  // before the iOS audio category is configured, causing AURemoteIO -10851.
  useEffect(() => {
    let active = true;
    fetchToken()
      .then((t) => active && setToken(t))
      .catch((err) => active && setConnectError(err.message));
    return () => { active = false; };
  }, []);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.base100 }]}
    >
      {/* Dynamic Status Bar Styles */}
      <ExpoStatusBar style={themeName === "dark" ? "light" : "dark"} />
      <StatusBar
        barStyle={themeName === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.base100}
      />

      {/* Top Header Navigation Panel */}
      {/* <View style={[
        styles.header,
        {
          backgroundColor: colors.base200,
          borderBottomColor: colors.cardBorder
        }
      ]}>
        <Text style={[styles.headerLogo, { color: colors.baseContent }]}>Donna</Text>
        <TouchableOpacity style={[styles.headerIconButton, { backgroundColor: colors.base300 }]}>
          <Ionicons name="notifications-outline" size={22} color={colors.baseContent} />
          <View style={[styles.headerNotificationDot, { backgroundColor: colors.secondary }]} />
        </TouchableOpacity>
      </View> */}

      {/* LiveKit connection wraps the whole app so audio + transcripts
          stay alive across tabs. Renders a connecting state until token resolves. */}
      {token ? (
        <LiveKitRoom
          serverUrl={LIVEKIT_URL}
          token={token}
          connect={true}
          audio={true}
          video={false}
          style={styles.room}
          onConnected={() => console.log('[Donna] LiveKit room connected ✓')}
          onDisconnected={(reason) => console.log('[Donna] LiveKit room disconnected:', reason)}
          onError={(err) => console.error('[Donna] LiveKit room error:', err?.message ?? err)}
        >
          <Tab.Navigator
            tabBar={(props) => <TabBar {...props} />}
            screenOptions={{
              headerShown: false,
            }}
          >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Tasks" component={TasksScreen} />
            <Tab.Screen name="Connectors" component={ConnectorsScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
          </Tab.Navigator>
        </LiveKitRoom>
      ) : (
        <View style={styles.connecting}>
          <ActivityIndicator color={colors.primary} />
          <Text
            style={[styles.connectingText, { color: colors.neutralContent }]}
          >
            {connectError
              ? `Connection error: ${connectError}`
              : "Connecting to Donna…"}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <AppContent />
      </NavigationContainer>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  room: {
    flex: 1,
  },
  connecting: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  connectingText: {
    marginTop: 12,
    fontSize: 13,
    textAlign: "center",
  },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  headerLogo: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  headerIconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  headerNotificationDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
