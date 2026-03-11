/* eslint-disable @typescript-eslint/no-unused-vars */

/**
 * @format
 */
import * as React from 'react';
import {NativeBaseProvider} from 'native-base';
import * as Sentry from '@sentry/react-native';
import Toast from 'react-native-toast-message';
import NavContainer from './navigation';
import {useAppTheme} from './theme';
import AppProviders from './AppProvider';
import {PersistGate} from 'redux-persist/integration/react';
import {persistStore} from 'redux-persist';
import {store} from './redux/store';
import {Provider} from 'react-redux';
import {app, firebaseConfig} from './fireBaseConfig/fireBaseConfig';
import {initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';

let persist = persistStore(store);

function SubApp() {
  const theme = useAppTheme();

  // just for check
  initializeApp(firebaseConfig);

  React.useEffect(() => {
    getAuth(app);
    getFirestore(app);
  });
  // just for check

  return (
    <>
      <NativeBaseProvider theme={theme}>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persist}>
            <NavContainer />
          </PersistGate>
        </Provider>
      </NativeBaseProvider>
      <Toast />
    </>
  );
}

function App() {
  return (
    <>
      <Sentry.ErrorBoundary>
        <AppProviders>
          <SubApp />
        </AppProviders>
      </Sentry.ErrorBoundary>
    </>
  );
}

export default App;
