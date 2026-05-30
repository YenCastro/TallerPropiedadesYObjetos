function ListaCompras (){
    this.productos = [];

    this.agregar = function(){
        this.productos.push("Mora", "Fresa", "Leche");
        console.log(this.productos)
    }
    this.mostrar = function (){
        for(let i = 0; i < this.productos.length; i++){
            console.log(`${i + 1} ${this.productos[i]}`); 
        }
    }
}

let miLista = new ListaCompras();

miLista.agregar();
miLista.mostrar();