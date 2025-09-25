class InventarioViejo {
    private equipos: any[] = [];
    
    addItem(nombre: string): void {
        this.equipos.push({ nombre: nombre });
    }
    
    getItems(): any[] {
        return this.equipos;
    }
}

class AdaptadorInventario {
    private inventarioViejo: InventarioViejo;
    
    constructor(inventarioViejo: InventarioViejo) {
        this.inventarioViejo = inventarioViejo;
    }
    
    agregarEquipo(nombre: string, tipo: string, estado: string): void {
        this.inventarioViejo.addItem(nombre);
        
        const equipos = this.inventarioViejo.getItems();
        const ultimoEquipo = equipos[equipos.length - 1];
        ultimoEquipo.tipo = tipo;
        ultimoEquipo.estado = estado;
    }
    
    listarEquipos(): any[] {
        return this.inventarioViejo.getItems();
    }
}

const inventarioViejo: InventarioViejo = new InventarioViejo();
const adaptador: AdaptadorInventario = new AdaptadorInventario(inventarioViejo);
adaptador.agregarEquipo("Router Cisco", "Red", "disponible");
console.log(adaptador.listarEquipos());

