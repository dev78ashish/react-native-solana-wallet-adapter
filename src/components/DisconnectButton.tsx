import {transact} from '@solana-mobile/mobile-wallet-adapter-protocol-web3js';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

import {useAuthorization} from './providers/AuthorizationProvider';

type Props = {
  title?: string;
};

export default function DisconnectButton({title = 'Disconnect'}: Props) {
  const {deauthorizeSession} = useAuthorization();

  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.8}
      onPress={() => {
        transact(async wallet => {
          await deauthorizeSession(wallet);
        });
      }}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FF4D4D',
    borderColor: '#fff',
    borderWidth: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    paddingHorizontal: 15
  },
});
