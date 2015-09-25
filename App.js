import 'react-native-gesture-handler';
import React, {useEffect} from 'react';

import SplashScreen from 'react-native-splash-screen';

import {Navigator} from './src/navigation/navigator';

export const App = () => {
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return <Navigator />;
};

// hobby-session-28

// hobby-session-15

// hobby-session-38

// hobby-session-47

// hobby-session-11

// hobby-session-23

// hobby-session-30
