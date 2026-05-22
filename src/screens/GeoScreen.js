import { useState } from "react";

import * as Location from 'expo-location';
import { Text, Button, View } from "react-native";

//npx expo install expo-location

export default function GeoScreen(){

    const [location, setLocation] = useState(null);

    async function obterLocalizacao(){
        
        const { status } = await Location.requestForegroundPermissionsAsync();

        if(status !== 'granted'){
            alert('Permissao negada');
            return;
        }

        const response = await Location.getCurrentPositionAsync({});
        setLocation(response);
        console.log(response);

    }

    return (
        <View>
            <Text>Geolocalização</Text>
            <Button
                title="Obter Localização"
                onPress={obterLocalizacao}
            />
        </View>
    )
}