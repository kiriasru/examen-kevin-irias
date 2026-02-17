import { View, Text, FlatList } from 'react-native'
import { useContextBanco } from '../provider/ProviderBanco'

export default function Historico() {

    const { movimientos } = useContextBanco();

    return (
        <View style={{flex: 1, padding: 16}}>
            <Text>Historial de Transacciones</Text>

            <FlatList 
                data={movimientos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <Text>{item.tipo} $. {item.monto}</Text>
                )}
            />
        </View>
    );

}