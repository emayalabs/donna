import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';

export default function MessageBubble({ text, isUser, isFinal }) {
  const { colors } = useApp();

  return (
    <View
      style={[
        styles.row,
        { justifyContent: isUser ? 'flex-end' : 'flex-start' },
      ]}
    >
      <View
        style={[
          styles.bubble,
          isUser
            ? { backgroundColor: colors.primary, borderBottomRightRadius: 4 }
            : {
                backgroundColor: colors.base200,
                borderColor: colors.cardBorder,
                borderWidth: 1,
                borderBottomLeftRadius: 4,
              },
        ]}
      >
        <Text
          style={[
            styles.text,
            { color: isUser ? '#FFFFFF' : colors.baseContent },
            !isFinal && styles.interim,
          ]}
        >
          {text}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  bubble: {
    maxWidth: '82%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  interim: {
    opacity: 0.55,
    fontStyle: 'italic',
  },
});
