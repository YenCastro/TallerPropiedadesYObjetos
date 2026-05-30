function Libro (titulo, autor){
    this.nombreLibro = titulo;
    this.autorLibro = autor;
    this.prestado = false;
    

    this.prestar = function(){
    if(this.prestado === true){
        console.log(`Error, el libro "${this.nombreLibro}" no está disponible`);
    
    }else {
        this.prestado = true;
        console.log(`El libro "${this.nombreLibro}" está disponible.`); 
    }
}
}
    

let libroUno = new Libro ("The hunger games", "Suzanne Collins");

libroUno.prestar();
libroUno.prestar();



//        return `${this.nombreLibro} ${this.autorLibro}`