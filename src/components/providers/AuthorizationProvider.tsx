import {PublicKey} from '@solana/web3.js';
import {
  Account as AuthorizedAccount,
  AuthorizationResult,
  AuthorizeAPI,
  AuthToken,
  Base64EncodedAddress,
  DeauthorizeAPI,
} from '@solana-mobile/mobile-wallet-adapter-protocol';
import {toUint8Array} from 'js-base64';
import {useState, useCallback, ReactNode} from 'react';
import React from 'react';

export type Account = Readonly<{
  address: Base64EncodedAddress;
  publicKey: PublicKey;
}>;

function getAccountFromAuthorizedAccount(account: AuthorizedAccount): Account {
  return {
    ...account,
    publicKey: getPublicKeyFromAddress(account.address),
  };
}

function getPublicKeyFromAddress(address: Base64EncodedAddress): PublicKey {
  return new PublicKey(toUint8Array(address));
}

export const APP_IDENTITY = {
  name: 'React Native dApp',
  uri: 'https://solanamobile.com',
  icon: 'favicon.ico',
};

export interface AuthorizationProviderContext {
  accounts: Account[] | null;
  authorizeSession: (wallet: AuthorizeAPI) => Promise<Account>;
  deauthorizeSession: (wallet: DeauthorizeAPI) => Promise<void>;
  selectedAccount: Account | null;
}

const AuthorizationContext = React.createContext<AuthorizationProviderContext>({
  accounts: null,
  authorizeSession: (_wallet: AuthorizeAPI) => {
    throw new Error('AuthorizationProvider not initialized');
  },
  deauthorizeSession: (_wallet: DeauthorizeAPI) => {
    throw new Error('AuthorizationProvider not initialized');
  },
  selectedAccount: null,
});

function AuthorizationProvider(props: {children: ReactNode}) {
  const {children} = props;
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [authToken, setAuthToken] = useState<AuthToken | null>(null);

  const authorizeSession = useCallback(
    async (wallet: AuthorizeAPI) => {
      const authorizationResult: AuthorizationResult = await wallet.authorize({
        identity: APP_IDENTITY,
      });

      const account = getAccountFromAuthorizedAccount(
        authorizationResult.accounts[0],
      );

      setSelectedAccount(account);
      setAuthToken(authorizationResult.auth_token);

      return account;
    },
    [],
  );

  const deauthorizeSession = useCallback(
    async (wallet: DeauthorizeAPI) => {
      if (!authToken) return;
      await wallet.deauthorize({auth_token: authToken});
      setSelectedAccount(null);
      setAuthToken(null);
    },
    [authToken],
  );

  const value = {
    accounts: selectedAccount ? [selectedAccount] : null,
    authorizeSession,
    deauthorizeSession,
    selectedAccount,
  };

  return (
    <AuthorizationContext.Provider value={value}>
      {children}
    </AuthorizationContext.Provider>
  );
}

const useAuthorization = () => React.useContext(AuthorizationContext);

export {AuthorizationProvider, useAuthorization};
