import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useContextBanco } from "../provider/ProviderBanco";

export default function Transferencias() {

    const { transferir } = useContextBanco();
    const [cuenta, setCuenta] = useState<string>('');
    const [monto, setMonto] = useState<string>('');
    const [destinatario, setDestinatario] = useState<string>('');
    
    function enviarTransferencia() {

        const montoNumerico = parseFloat(monto);

        if (isNaN(montoNumerico) || montoNumerico <= 0) {
            alert('Ingresa un monto valido');
            setMonto('');
            return;
        }

        transferir(montoNumerico, `Transferencia a ${destinatario} (Cuenta: ${cuenta})`);
        setCuenta('');
        setMonto('');
        setDestinatario('');
        alert('Transferencia enviada');
    }

    return (
        <View style={{flex: 1, padding: 16}}>
            <View style={{padding: 12, backgroundColor: '#e3e3e3', marginBottom: 12}}>
                <Text>Bienvenido a la Aplicacion de MiBanco erapalo</Text>
            </View>

            <TextInput style={styles.input} placeholder="Numero de cuenta" value={cuenta} onChangeText={setCuenta} />
            <TextInput style={styles.input} placeholder="Monto" value={monto} onChangeText={setMonto} />
            <TextInput style={styles.input} placeholder="Nombre destinatario" value={destinatario} onChangeText={setDestinatario} />

            <Button title="Transferir saldo" onPress={enviarTransferencia} />
        </View>
    )

}

const styles = StyleSheet.create({
    input: {
        padding: 6,
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 12
    }
});