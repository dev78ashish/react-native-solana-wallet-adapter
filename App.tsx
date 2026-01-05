import {clusterApiUrl} from '@solana/web3.js';
import React from 'react';
import { StyleSheet} from 'react-native';
import { ConnectionProvider, RPC_ENDPOINT } from './src/components/providers/ConnectionProvider';
import { AuthorizationProvider } from './src/components/providers/AuthorizationProvider';
import { Header } from './src/components/Header';
import MainScreen from './src/screens/MainScreen';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function App() {
  return (
    <ConnectionProvider
      config={{commitment: 'processed'}}
      endpoint={clusterApiUrl(RPC_ENDPOINT)}>
      <AuthorizationProvider>
        <SafeAreaView style={styles.shell}>
          <Header />
          <MainScreen />
        </SafeAreaView>
      </AuthorizationProvider>
    </ConnectionProvider>
  );
}

const styles = StyleSheet.create({
  shell: {
    height: '100%',
  },
});
