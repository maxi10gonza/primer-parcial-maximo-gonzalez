class Soporte {
    actualizar(mensaje: string): void {
        console.log(`Soporte notificado: ${mensaje}`);
    }
}

class Equipo {
    private observadores: any[] = [];
    private nombre: string;
    private estado: string;
    
    constructor(nombre: string, tipo: string, estado: string) {
        this.nombre = nombre;
        this.estado = estado;
    }
    
    agregarObservador(observador: any): void {
        this.observadores.push(observador);
    }
    
    cambiarEstado(nuevoEstado: string): void {
        this.estado = nuevoEstado;
        const mensaje = `${this.nombre} ha cambiado su estado a ${nuevoEstado}`;
        this.observadores.forEach(obs => obs.actualizar(mensaje));
    }
}

const soporte = new Soporte();
const equipo = new Equipo("Notebook HP", "Portátil", "disponible");
equipo.agregarObservador(soporte);
equipo.cambiarEstado("en reparación");