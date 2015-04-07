import {View, Text} from 'react-native';
import React from 'react';
import {Categories} from '../components/Categories';
import {ProductGrid} from '../components/ProductGrid';

export const Category = ({navigation}) => {
  return (
    <View>
      <View>
        <Categories />
      </View>

      <ProductGrid byCategory={true} navigation={navigation} />
    </View>
  );
};

// hobby-session-1

// hobby-session-14

// hobby-session-16

// hobby-session-32

// hobby-session-6

// hobby-session-57

// hobby-session-22

// hobby-session-37
