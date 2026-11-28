import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, SectionList, Image, Button } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { datasource } from './data';

const Home = ({ navigation, route }) => {
    const renderItem = ({ item, index, section }) => {
        return (
            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => {
                    navigation.navigate('Edit', {
                        index: index,
                        type: section.title,
                        name: item.name,
                        card: item.card,
                    });
                }}
            >
                <Text style={styles.textStyle}>{item.name}</Text>
                <Image
                    source={{
                        uri: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_'
                            + item.card + '-2x.png',
                    }}
                    onError={(event) => {
                        console.log('Image failed:', item.name, item.card, event.nativeEvent.error);
                    }}
                    style={styles.imageStyle}
                />
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.topBar}>
                <Button
                    title="Add Pokemon"
                    onPress={() => navigation.navigate('Add')}
                />
            </View>

            <SectionList
                sections={datasource}
                extraData={route.params}
                keyExtractor={(item, index) => item.card + '-' + index}
                renderItem={renderItem}
                renderSectionHeader={({ section: { title, icon, bgColor } }) => (
                    <View style={[styles.headerStyle, { backgroundColor: bgColor }]}>
                        <FontAwesome5 name={icon} size={24} color="black" />
                        <Text style={styles.headerText}>{title}</Text>
                    </View>
                )}
            />

            <StatusBar style="auto" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 20,
        marginBottom: 20,
    },
    topBar: {
        backgroundColor: 'white',
        padding: 15,
    },
    opacityStyle: {
        backgroundColor: 'lavender',
        borderWidth: 1,
        marginHorizontal: 15,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: 10,
    },
    textStyle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    imageStyle: {
        width: 180,
        height: 250,
    },
    headerStyle: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 15,
        marginTop: 15,
        padding: 3,
        borderWidth: 1,
    },
    headerText: {
        fontSize: 24,
        marginLeft: 10,
    },
});



export default Home;