import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './data';

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState(route.params.name);
    const [card, setCard] = useState(route.params.card);
    const [type, setType] = useState(route.params.type);

    const index = route.params.index;

    let originalSection = 0;
    if (route.params.type === 'Psychic') {
        originalSection = 1;
    } else if (route.params.type === 'Dark') {
        originalSection = 2;
    }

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
                title="Save"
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

                    if (originalSection === newSection) {
                        datasource[originalSection].data[index] = pokemon;
                    } else {
                        datasource[originalSection].data.splice(index, 1);
                        datasource[newSection].data.push(pokemon);
                    }

                    navigation.navigate('Home');
                }}
            />

            <Button
                title="Delete"
                onPress={() => {
                    Alert.alert('Confirm Delete', 'Delete this Pokemon?', [
                        { text: 'No' },
                        {
                            text: 'Yes',
                            onPress: () => {
                                datasource[originalSection].data.splice(index, 1);
                                navigation.navigate('Home');
                            },
                        },
                    ]);
                }}
            />
        </View>
    );
};


export default Edit;