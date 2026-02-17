import { createContext } from "react";
import { Movimiento } from "../modelos/Movimiento";

export const ContextBanco = createContext({
    saldo: 10000,
    movimientos: [] as Movimiento[],
    depositar: (monto: number) => {},
    transferir: (monto: number, descripcion: string) => {}
});