class Configuracion {
    private static instancia: Configuracion;
    private datos: { [key: string]: string } = {};
    
    private constructor() {}
    
    static obtenerInstancia(): Configuracion {
        if (!Configuracion.instancia) {
            Configuracion.instancia = new Configuracion();
        }
        return Configuracion.instancia;
    }
    
    set(clave: string, valor: string): void {
        this.datos[clave] = valor;
    }
    
    get(clave: string): string {
        return this.datos[clave] || "";
    }
}

const conf1 = Configuracion.obtenerInstancia();
const conf2 = Configuracion.obtenerInstancia();
conf1.set("modo", "producción");
console.log(conf2.get("modo"));