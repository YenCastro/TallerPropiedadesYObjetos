// Ejercicio 4: Carrito de Compras con Descuentos

function Carrito(){
   this.productos = [];
   this.total = 0;
   this.agregarProducto = function(listaCarrito){
    for(i=0;i<listaCarrito.length;i++){

        this.productos.push(listaCarrito[i]);
        this.total += listaCarrito[i].precio;

    }
         
   };
   this.calcularDescuento = function(){
       if(this.total >= 100){
        let descuento = (this.total * 10) /100;
        console.log((this.total) - descuento);
        
       }else if(this.total >= 50 && this.total < 100){

        let descuento = (this.total * 5) /100;
        console.log((this.total) - descuento);

       }else{
        console.log(this.total);
       } 
   }

}


let carritoCompra = new Carrito();


const listaCarrito = [
    {nombre:"Balon",precio:15},
    {nombre:"Guantes",precio:35},
    {nombre:"Gorra",precio:45}
]

carritoCompra.agregarProducto(listaCarrito);

carritoCompra.calcularDescuento();