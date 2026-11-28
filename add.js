import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './data';

const Add = ({ navigation }) => {
    const [name, setName] = useState('');
    const [card, setCard] = useState('');
    const [type, setType] = useState('Water');

    return (
        <View style={{ margin: 15 }}>
            <Text>Pokemon name:</Text>
            <TextInput
                value={name}
                onChangeText={setName}
                style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
            />

            <Text>Card number:</Text>
            <TextInput
                value={card}
                onChangeText={setCard}
                keyboardType="number-pad"
                style={{ borderWidth: 1, padding: 8 }}
            />

            <Picker selectedValue={type} onValueChange={setType}>
                <Picker.Item label="Water" value="Water" />
                <Picker.Item label="Psychic" value="Psychic" />
                <Picker.Item label="Dark" value="Dark" />
            </Picker>

            <Button
                title="Add"
                onPress={() => {
                    if (name.trim() === '' || card.trim() === '') {
                        Alert.alert('Enter a name and card number.');
                        return;
                    }

                    let newSection = 0;
                    if (type === 'Psychic') {
                        newSection = 1;
                    } else if (type === 'Dark') {
                        newSection = 2;
                    }

                    const pokemon = { name: name.trim(), card: card.trim() };

                    for (const section of datasource) {
                        for (const existing of section.data) {
                            if (
                                existing.name.trim().toLowerCase() ===
                                pokemon.name.toLowerCase() ||
                                existing.card === pokemon.card
                            ) {
                                Alert.alert('That Pokémon name or card number already exists.');
                                return;
                            }
                        }
                    }

                    datasource[newSection].data.push(pokemon);
                    navigation.navigate('Home');
                }}
            />
        </View>
    );
};


export default Add;