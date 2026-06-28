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
      onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
      onLayout={() => listRef.current?.scrollToEnd({ animated: false })}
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
