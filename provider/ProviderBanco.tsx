import { useState, useContext } from 'react';
import { Plantilla } from '../modelos/Plantilla';
import { Movimiento } from '../modelos/Movimiento';
import { ContextBanco } from '../context/ContextBanco';
import { Alert } from 'react-native';

export default function ProviderBanco({ children }: Plantilla) {

    const [saldo, setSaldo] = useState<number>(10000);    
    const [movimientos, setMovimientos] = useState<Movimiento[]>([]);

    function depositar(monto: number) {

        setSaldo(saldo + monto);

        const nuevoMovimiento:Movimiento = {
            id: movimientos.length + 1,
            detalle: `Depósito de $${monto}`,
            tipo: 'Deposito',
            monto: monto
        };

        setMovimientos([...movimientos, nuevoMovimiento]);

    }

    function transferir(monto: number, descripcion: string) {
        if (monto > saldo) {
            Alert.alert('Saldo insuficiente');
            return;
        }

        setSaldo(saldo - monto);
        const nuevoMovimiento:Movimiento = {
            id: movimientos.length + 1,
            detalle: descripcion,
            tipo: 'Retiro',
            monto: monto
        }
        setMovimientos([...movimientos, nuevoMovimiento]);
    }

    return (
        <ContextBanco.Provider value={{saldo, movimientos, depositar, transferir}}>
            {children}
        </ContextBanco.Provider>
    )

}

export function useContextBanco() {
    return useContext(ContextBanco);
}