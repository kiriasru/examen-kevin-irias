import { View, Text, Button, FlatList } from 'react-native'
import { useContextBanco } from '../provider/ProviderBanco'

export default function Inicio() {

    const { saldo, depositar, movimientos } = useContextBanco();

    return (
        <View style={{flex: 1, padding: 16}}>
            <View style={{padding: 12, backgroundColor: '#e3e3e3', marginBottom: 12}}>
                <Text>Bienvenido a la APlicacion de MiBanco erapalo</Text>
            </View>

            <Text>Saldo Actual:</Text>
            <Text>$ {saldo}</Text>

            <Button title='Depositar Saldo' onPress={() => depositar(500)}></Button>

            <FlatList
                style={{marginTop: 16}}
                data={movimientos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <Text>{item.detalle}</Text>
                )}
            />
        </View>
    );

}