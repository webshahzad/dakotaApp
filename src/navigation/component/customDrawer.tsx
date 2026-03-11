/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import React, {useMemo, useEffect} from 'react';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import {isArray} from 'lodash';
import DrawerRenderItem, {IDrawerItem} from './DrawerRenderItem';
import {View} from 'native-base';
import {useAppTheme} from '../../theme/useTheme';
import {Button} from '../../components/PaperButton';
import Toast from 'react-native-toast-message';
import {useDispatch} from 'react-redux';
import {logout} from '../../redux/auth/authSlice';
import CustomButton from '../../components/CustomButton';

const CustomDrawer = (props: DrawerContentComponentProps) => {
  const {navigation, state} = props;
  const theme = useAppTheme();
  const dispatch = useDispatch();

  const onLogout = () => {
    setTimeout(() => {
      dispatch(logout());
      Toast.show({
        type: 'success',
        text1: 'Logged out successfully',
        visibilityTime: 2000,
      });
    }, 1000);
  };

  const focusedRoute = state.routes[state.index]?.name;

  const closeDrawer = () => {
    navigation.closeDrawer();
  };

  const section: IDrawerItem[] | void = useMemo(() => {
    const list: IDrawerItem[] = [
      {
        id: 1,
        label: 'Home',
        routeName: 'Home',
      },
      {
        id: 2,
        label: 'Profile',
        routeName: 'Profile',
      },
      {
        id: 3,
        label: 'Subscriptions',
        routeName: 'Subscriptions',
      },
      {
        id: 4,
        label: 'Book Marks',
        routeName: 'BookMark',
      },
    ];
    return list;
  }, []);

  const goTo = (option: IDrawerItem) => {
    closeDrawer();
    navigation.navigate(option.routeName, option.params);
  };
  const onSelect = (selectedItem: IDrawerItem, focused: boolean) => {
    if (!focused && selectedItem.routeName) {
      goTo(selectedItem);
    } else {
      closeDrawer();
    }
  };

  return (
    <View style={{flex: 1}}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          justifyContent: 'space-between',
          flex: 1,
        }}>
        <View flex={1} paddingTop={5}>
          <View>
            {isArray(section) &&
              section.length > 0 &&
              section.map(item => {
                const focused = focusedRoute === item.routeName;
                const key = `drawer_item_${item.label}`;
                return (
                  <DrawerRenderItem
                    focused={focused}
                    item={item}
                    key={key}
                    theme={theme}
                    onSelect={onSelect}
                  />
                );
              })}
          </View>
          <View px={5} position="absolute" bottom={0} mb={5} width="100%">
            <CustomButton
              title="Log Out"
              onPressHandler={() => {
                onLogout();
              }}
            />
          </View>
        </View>
      </DrawerContentScrollView>
    </View>
  );
};

export default CustomDrawer;
