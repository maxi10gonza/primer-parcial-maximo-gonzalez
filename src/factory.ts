class Equipo {
  nombre: string;
  ram: string;
  procesador: string;

  constructor(nombre: string, ram: string, procesador: string) {
    this.nombre = nombre;
    this.ram = ram;
    this.procesador = procesador;
  }

  detalles(): string {
    return `${this.nombre} con ${this.ram} RAM y procesador ${this.procesador}`;
  }
}

class Notebook extends Equipo {
  detalles(): string {
    return `Notebook ${super.detalles()}`;
  }
}

class Desktop extends Equipo {
  detalles(): string {
    return `Desktop ${super.detalles()}`;
  }
}

class Servidor extends Equipo {
  detalles(): string {
    return `Servidor ${super.detalles()}`;
  }
}

class EquipoFactory {
  crearEquipo(tipo: string, nombre: string, ram: string, procesador: string): Equipo {
    switch (tipo) {
      case "Notebook":
        return new Notebook(nombre, ram, procesador);
      case "Desktop":
        return new Desktop(nombre, ram, procesador);
      case "Servidor":
        return new Servidor(nombre, ram, procesador);
      default:
        throw new Error("Tipo de equipo no reconocido");
    }
  }
}

const factory = new EquipoFactory();
const server = factory.crearEquipo("Servidor", "Dell PowerEdge", "32GB", "Xeon");
console.log(server.detalles());
