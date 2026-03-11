/* eslint-disable @typescript-eslint/no-unused-vars */
import {Text, View} from 'native-base';
import React from 'react';
import {TouchableOpacity, StyleSheet} from 'react-native';
import {AppTheme} from '../../theme';

export interface IDrawerItem {
  id: number;
  label: string;
  routeName: string;
  params?: Record<string, string>;
}

interface IDrawerRenderItemProps {
  item: IDrawerItem;
  focused: boolean;
  onSelect?: (item: IDrawerItem, focused: boolean) => void;
  theme: AppTheme;
}

function DrawerRenderItem(props: IDrawerRenderItemProps) {
  const {theme, focused, item, onSelect} = props;
  const onItemPress = () => onSelect?.(item, focused);
  const key = `comment-item-${item.label}`;

  return (
    <View key={key}>
      <View
        style={styles.shadow}
        m={2}
        justifyContent="center"
        flexDirection="row">
        <View p={2} borderRadius={4} width="100%" justifyContent="center">
          <TouchableOpacity onPress={onItemPress}>
            <Text fontWeight="bold" fontSize={16} color="#000">
              {item?.label}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.17,
    shadowRadius: 3.05,
    elevation: 4,
  },
  btn: {
    backgroundColor: '#233973',
    borderRadius: 10,
  },
  payment: {
    marginTop: 10,
  },
});

export default DrawerRenderItem;
