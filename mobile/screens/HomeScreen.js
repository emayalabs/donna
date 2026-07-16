import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Track } from "livekit-client";
import {
  useVoiceAssistant,
  useLocalParticipant,
  useRemoteParticipants,
  useTrackTranscription,
  useChat,
  useConnectionState,
} from "@livekit/react-native";
import { ConnectionState } from "livekit-client";
import { useApp } from "../context/AppContext";
import ModeToggle from "../components/ModeToggle";
import ChatPanel from "../components/ChatPanel";
import WaveformVisualizer from "../components/WaveformVisualizer";
import SpeakingAmbientWash from "../components/SpeakingAmbientWash";

// Map LiveKit AgentState -> status pill copy.
const STATE_LABEL = {
  disconnected: "OFFLINE",
  connecting: "CONNECTING",
  initializing: "CONNECTING",
  listening: "LISTENING",
  thinking: "THINKING",
  speaking: "DONNA SPEAKING",
};

export default function HomeScreen() {
  const { colors } = useApp();
  const [mode, setMode] = useState("voice");
  const [draft, setDraft] = useState("");
  const [micOn, setMicOn] = useState(false);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const { state, agentTranscriptions } = useVoiceAssistant();
  const connectionState = useConnectionState();
  const { localParticipant, isMicrophoneEnabled, microphoneTrack } =
    useLocalParticipant();
  const remoteParticipants = useRemoteParticipants();
  const userTrackRef = microphoneTrack
    ? {
        participant: localParticipant,
        source: Track.Source.Microphone,
        publication: microphoneTrack,
      }
    : undefined;
  const { segments: userSegments } = useTrackTranscription(userTrackRef);
  const { chatMessages, send, isSending } = useChat();

  const status = STATE_LABEL[state] || "CONNECTING";
  const isSpeaking = state === "speaking";
  const isListening = state === "listening" && isMicrophoneEnabled;

  // Unified, time-ordered transcript shared by both modes.
  // Voice mode: agentTranscriptions + userVoice
  // Chat mode: agentChat (remote chatMessages) + userTyped (local chatMessages)
  const messages = useMemo(() => {
    const agentMsgs = agentTranscriptions.map((s) => ({
      id: `a-${s.id}`,
      text: s.text,
      isUser: false,
      isFinal: s.final,
      ts: s.firstReceivedTime,
    }));
    const userVoice = userSegments.map((s) => ({
      id: `u-${s.id}`,
      text: s.text,
      isUser: true,
      isFinal: s.final,
      ts: s.firstReceivedTime,
    }));
    const userTyped = chatMessages
      .filter((m) => m.from?.isLocal)
      .map((m) => ({
        id: `c-${m.id}`,
        text: m.message,
        isUser: true,
        isFinal: true,
        ts: m.timestamp,
      }));
    const agentChat = chatMessages
      .filter((m) => !m.from?.isLocal)
      .map((m) => ({
        id: `d-${m.id}`,
        text: m.message,
        isUser: false,
        isFinal: true,
        ts: m.timestamp,
      }));
    return [...agentMsgs, ...userVoice, ...userTyped, ...agentChat].sort(
      (a, b) => a.ts - b.ts,
    );
  }, [agentTranscriptions, userSegments, chatMessages]);

  // Sync mode → participant attribute (tells the backend) and mic state.
  // Mic is never auto-enabled — user must tap the button. Only auto-disable on chat.
  // Gate on LiveKit room connection (not agent state) so the signal channel is ready.
  useEffect(() => {
    if (
      !localParticipant ||
      connectionState !== ConnectionState.Connected
    ) {
      return;
    }
    localParticipant
      .setAttributes({ inputMode: mode })
      .catch((e) => console.warn("[Donna] setAttributes failed:", e));

    if (mode === "chat") {
      setMicOn(false);
    }
  }, [localParticipant, mode, connectionState]);

  // Single source of truth for mic intent: keep the real mic mirroring
  // `micOn`, re-asserting on reconnect/re-publish so it can never drift live.
  useEffect(() => {
    if (!localParticipant || state === "disconnected") return;
    localParticipant.setMicrophoneEnabled(micOn);
  }, [localParticipant, micOn, state]);

  // Sync mode → remote audio subscriptions (immediate audio mute/unmute).
  useEffect(() => {
    const subscribed = mode === "voice";
    remoteParticipants.forEach((participant) => {
      participant.audioTrackPublications.forEach((publication) => {
        publication.setSubscribed(subscribed);
      });
    });
  }, [mode, remoteParticipants]);

  // Pulse the orb only while Donna is speaking.
  useEffect(() => {
    if (!isSpeaking) {
      pulseAnim.stopAnimation();
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.25,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [isSpeaking]);

  // Breathing status dot.
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0.4,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const toggleMic = () => {
    setMicOn((v) => !v);
  };

  const handleSend = async () => {
    const text = draft.trim();
    if (!text || isSending) return;
    setDraft("");
    try {
      await send(text);
    } catch (e) {
      // Restore the draft so the user can retry.
      setDraft(text);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.base100 }]}>
      {mode === "voice" && (
        <SpeakingAmbientWash active={isSpeaking} color={colors.primary} />

      )}

      <View style={styles.foreground}>
        <View style={styles.toggleRow}>
          <ModeToggle value={mode} onChange={setMode} />
        </View>

        {mode === "voice" ? (
          <>
            <View style={styles.voiceHeader}>
            <View style={styles.orbContainer}>
              <Animated.View
                style={[
                  styles.orbPulseRing,
                  {
                    transform: [{ scale: pulseAnim }],
                    backgroundColor: colors.primary,
                  },
                ]}
              />
              <View
                style={[
                  styles.orbCore,
                  {
                    backgroundColor: colors.base300,
                    shadowColor: colors.primary,
                    borderColor: `${colors.primary}66`,
                    borderWidth: 2,
                  },
                ]}
              >
                <Image
                  source={require("../assets/donna_square.png")}
                  style={styles.logoImage}
                />
              </View>
            </View>

            <View
              style={[
                styles.statusPill,
                {
                  backgroundColor: `${colors.primary}15`,
                  borderColor: `${colors.primary}40`,
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.statusDot,
                  { opacity: fadeAnim, backgroundColor: colors.primary },
                ]}
              />
              <Text style={[styles.statusText, { color: colors.primary }]}>
                {status}
              </Text>
            </View>
          </View>

          <View style={styles.transcript}>
            <ChatPanel messages={messages} />
          </View>

          <View style={styles.micRow}>
            <TouchableOpacity
              style={[
                styles.micButton,
                {
                  backgroundColor: isMicrophoneEnabled
                    ? colors.primary
                    : colors.base300,
                  shadowColor: colors.primary,
                },
              ]}
              activeOpacity={0.85}
              onPress={toggleMic}
            >
              <Ionicons
                name={isMicrophoneEnabled ? "mic" : "mic-off"}
                size={30}
                color={isMicrophoneEnabled ? "#FFFFFF" : colors.neutralContent}
              />
            </TouchableOpacity>
            {/* Always mounted so useMultibandTrackVolume keeps its listener
                registered even when the waveform isn't visible. */}
            <View style={{ display: isListening ? "flex" : "none" }}>
              <WaveformVisualizer
                isActive={isListening}
                trackRef={userTrackRef}
              />
            </View>
            {!isListening && (
              <Text style={[styles.micHint, { color: colors.neutralContent }]}>
                {isMicrophoneEnabled
                  ? "Listening — tap to mute"
                  : "Muted — tap to speak"}
              </Text>
            )}
          </View>
        </>
      ) : (
        <KeyboardAvoidingView
          style={styles.chatMode}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        >
          <ChatPanel messages={messages} />
          <View
            style={[
              styles.inputRow,
              {
                backgroundColor: colors.base200,
                borderTopColor: colors.cardBorder,
              },
            ]}
          >
            <TextInput
              style={[
                styles.input,
                { backgroundColor: colors.base300, color: colors.baseContent },
              ]}
              placeholder="Message Donna…"
              placeholderTextColor={colors.neutralContent}
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={handleSend}
              returnKeyType="send"
              multiline
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                {
                  backgroundColor: draft.trim()
                    ? colors.primary
                    : colors.base300,
                },
              ]}
              activeOpacity={0.85}
              onPress={handleSend}
              disabled={!draft.trim() || isSending}
            >
              <Ionicons name="arrow-up" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  foreground: {
    flex: 1,
    zIndex: 1,
  },
  toggleRow: {
    paddingTop: 16,
    paddingBottom: 8,
    alignItems: "center",
  },
  voiceHeader: {
    alignItems: "center",
    paddingTop: 8,
  },
  orbContainer: {
    position: "relative",
    width: 120,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  orbPulseRing: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    opacity: 0.15,
  },
  orbCore: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  logoImage: {
    width: "100%",
    height: "100%",
    borderRadius: 42,
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  transcript: {
    flex: 1,
    marginTop: 8,
  },
  micRow: {
    alignItems: "center",
    paddingVertical: 12,
  },
  micButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 8,
  },
  micHint: {
    fontSize: 11,
    fontWeight: "500",
  },
  chatMode: {
    flex: 1,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    fontSize: 15,
    marginRight: 8,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
});
