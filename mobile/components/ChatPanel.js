import React, { useRef } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import MessageBubble from './MessageBubble';

/**
 * Scrolling transcript of the conversation. Shared by voice and chat modes.
 * @param {{ messages: Array<{id: string, text: string, isUser: boolean, isFinal: boolean}> }} props
 */
export default function ChatPanel({ messages, contentContainerStyle }) {
  const { colors } = useApp();
  const listRef = useRef(null);
  const scrollRafPending = useRef(false);

  const scrollToEnd = (animated) => {
    if (scrollRafPending.current) return;
    scrollRafPending.current = true;
    requestAnimationFrame(() => {
      scrollRafPending.current = false;
      listRef.current?.scrollToEnd({ animated });
    });
  };

  if (!messages.length) {
    return (
      <View style={styles.empty}>
        <Text style={[styles.emptyText, { color: colors.neutralContent }]}>
          Your conversation with Donna will appear here.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      ref={listRef}
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <MessageBubble text={item.text} isUser={item.isUser} isFinal={item.isFinal} />
      )}
      contentContainerStyle={[styles.content, contentContainerStyle]}
      showsVerticalScrollIndicator={false}
      onContentSizeChange={() =>
        scrollToEnd(messages[messages.length - 1]?.isFinal !== false)
      }
      onLayout={() => scrollToEnd(false)}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
});
