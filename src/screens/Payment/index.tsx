/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useState} from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {Text, View} from 'native-base';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import {useAppTheme} from '../../theme/useTheme';
import {Radio} from '../../components/Radio';
import {Button} from '../../components/PaperButton';
import {TextField} from '../../components/TextField';

interface BioCharacters {
  navigation?: any;
}

function Payment(props: BioCharacters) {
  const {navigation} = props;
  const theme = useAppTheme();

  const [selectedOption, setSelectedOption] = useState<'creditCard' | 'payPal'>(
    'creditCard',
  );
  const isCardInfoVisible = selectedOption === 'creditCard';

  const handleOptionChange = (option: 'creditCard' | 'payPal') => {
    setSelectedOption(option);
  };

  return (
    <View>
      <View
        style={styles.shadow}
        justifyContent="center"
        borderRadius={10}
        m={5}
        bg="#fff">
        <View p={4}>
          <TouchableOpacity
            style={styles.payment}
            onPress={() => handleOptionChange('creditCard')}>
            <View
              p={5}
              borderWidth={2}
              borderColor="#233973"
              borderRadius={10}
              flexDir="row"
              justifyContent="space-between">
              <View alignItems="center" flexDir="row">
                <Feather color="#233973" name="credit-card" size={20} />
                <Text fontSize={16} pl={5} fontWeight="bold" color="#233973">
                  Credit Card
                </Text>
              </View>
              <Radio checked={selectedOption === 'creditCard'} />
            </View>
          </TouchableOpacity>
          {isCardInfoVisible && (
            <View py={5}>
              <View p={5} bg="#233973" borderRadius={10}>
                <Text pb={2} color="#fff">
                  Card Information
                </Text>
                <View p={1} bg="#fff" borderRadius={10}>
                  <TextField
                    borderRadius={0}
                    keyboardType="numeric"
                    style={styles.field}
                    variant="unstyled"
                    placeholder="Card No"
                    // error={touched.email ? errors.email : undefined}
                    maxLength={35}
                    // value={values.email}
                    // onBlur={handleBlur('email')}
                    // onChangeText={handleChange('email')}
                  />
                  <View borderBottomColor="gray.500" borderBottomWidth={1} />

                  <View flexDir="row">
                    <View width="50%">
                      <TextField
                        style={styles.field}
                        variant="unstyled"
                        placeholder="MM/YY"
                        // error={touched.email ? errors.email : undefined}
                        maxLength={35}
                        // value={values.email}
                        // onBlur={handleBlur('email')}
                        // onChangeText={handleChange('email')}
                      />
                    </View>
                    <View borderRightColor="gray.500" borderRightWidth={1} />

                    <View width="50%">
                      <TextField
                        style={styles.field}
                        variant="unstyled"
                        placeholder="CVC"
                        keyboardType="numeric"

                        // error={touched.email ? errors.email : undefined}
                        // value={values.email}
                        // onBlur={handleBlur('email')}
                        // onChangeText={handleChange('email')}
                      />
                    </View>
                  </View>
                </View>
              </View>
            </View>
          )}
          <TouchableOpacity
            style={styles.payment}
            onPress={() => handleOptionChange('payPal')}>
            <View
              p={5}
              borderWidth={2}
              borderColor="#233973"
              borderRadius={10}
              flexDir="row"
              justifyContent="space-between">
              <View alignItems="center" flexDir="row">
                <Entypo color="#233973" name="paypal" size={20} />
                <Text fontSize={16} pl={5} fontWeight="bold" color="#233973">
                  PayPal
                </Text>
              </View>
              <Radio checked={selectedOption === 'payPal'} />
            </View>
          </TouchableOpacity>

          <View>
            <View px={2} py={4} flexDir="row" justifyContent="space-between">
              <Text fontSize={16} fontWeight="bold" color="#233973">
                Total
              </Text>
              <Text fontSize={16} fontWeight="bold" color="#233973">
                $800
              </Text>
            </View>
            <Button title="Pay Now" />
          </View>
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
  field: {backgroundColor: '#fff'},
});

export default Payment;
