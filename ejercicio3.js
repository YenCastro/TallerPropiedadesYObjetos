function Reproductor (){
    this.estado = "detenido";

    this.play = function(){
        if (this.estado === "detenido" || this.estado === "pausado"){
            this.estado = "reproduciendo";
            console.log("Reproduciendo música");
            
        } else{
            console.log("Ya se esta reproduciendo la musica");
            
        }
    }

    this.pausar =function(){
        if(this.estado === "reproduciendo"){
            this.estado = "pausado";
            console.log("Música Pausada");
            
        } else{
            console.log("No hay música reproduciendose");
            
        }
    }

    this.detener = function(){
        this.estado = "detenido";
        console.log("Música detenida");
        
    }
}

let reproducir = new Reproductor();

reproducir.play();
reproducir.pausar();
reproducir.detener();