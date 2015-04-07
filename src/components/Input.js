import React, {useState} from 'react';
import {TextInput, View} from 'react-native';
import styles from '../styles';
import {SecondaryColor} from '../styles/theme';

import {FontAwesomeIcon} from '@fortawesome/react-native-fontawesome';

const Input = ({placeholder, text, setText, password, icon}) => {
  const [focused, setFocused] = useState(false);
  return (
    <View style={focused ? styles.inputViewFocused : styles.inputView}>
      {icon && <FontAwesomeIcon icon={icon} />}
      <TextInput
        secureTextEntry={password ? true : false}
        placeholder={placeholder}
        style={focused ? styles.inputFocused : styles.input}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        value={text}
        onChangeText={e => setText(e)}
        selectionColor={SecondaryColor}
      />
    </View>
  );
};

export default Input;

// hobby-session-17

// hobby-session-51

// hobby-session-58

// hobby-session-4

// hobby-session-27

// hobby-session-7
