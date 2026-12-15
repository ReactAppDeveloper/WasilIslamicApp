
import React, { useEffect } from 'react';
import { LogBox } from 'react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigation from './navigation';
import store from './redux/reduxToolkit/store';

const Quran = () => {
  useEffect(() => {
    LogBox.ignoreLogs([
      'Warning: ...',
      'Deprecation warning: ...',
    ]);

    LogBox.ignoreAllLogs(true);
  }, []);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppNavigation />
      </SafeAreaProvider>
    </Provider>
  );
};

export default Quran;
