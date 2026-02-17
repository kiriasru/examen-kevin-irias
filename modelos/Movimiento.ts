export interface Movimiento {
    id: number;
    detalle: string;
    tipo: 'Deposito' | 'Retiro';
    monto: number;
}