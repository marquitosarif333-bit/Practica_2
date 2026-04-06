
var usuario = {
    nombre: "Arif",
    rol: "Estudiante de programación",
    saludar: function() {
        console.log("Hola soy " + this.nombre + " y soy " + this.rol);
    }
};


usuario.saludar();


usuario.usuario = 12345;


console.log(usuario);


var coche = {
    marca: "Toyota",
    modelo: "Corolla",
    encendido: false,
    arrancar: function() {
        this.encendido = true;
    }
};


console.log("Antes de arrancar:", coche.encendido);
coche.arrancar();
console.log("Después de arrancar:", coche.encendido);
