const url = "https://hp-api.onrender.com/api/characters";

let personajes = [];

async function obtenerPersonajes(){

    try{

        const respuesta = await fetch(url);

        personajes = await respuesta.json();


        mostrarPersonajes(personajes);


    }catch(error){

        console.log("Error:",error);

    }

}

function mostrarPersonajes(lista){


    const contenedor = document.getElementById("contenedor");


    contenedor.innerHTML="";



    lista.forEach(personaje=>{


        const imagen = 
        personaje.image && personaje.image.trim() !== ""

        ? personaje.image

        : "harry.jpg";



        contenedor.innerHTML += `


        <div class="col-lg-4 col-md-6 mb-4">


            <div class="card">


                <img 
                src="${imagen}"
                class="card-img-top"
                alt="${personaje.name}">


                <div class="card-body">


                    <h4 class="card-title">
                        ${personaje.name}
                    </h4>



                    <p>
                    <strong>Casa:</strong>
                    ${personaje.house || "Sin casa"}
                    </p>


                    <p>
                    <strong>Actor:</strong>
                    ${personaje.actor || "Sin actor"}
                    </p>



                    <p>
                    <strong>Especie:</strong>
                    ${personaje.species}
                    </p>



                    <p>
                    <strong>Género:</strong>
                    ${personaje.gender}
                    </p>



                    <p>
                    <strong>Patronus:</strong>
                    ${personaje.patronus || "No tiene"}
                    </p>



                    <p>
                    <strong>Estado:</strong>
                    ${personaje.alive ? "Vivo 🟢" : "Muerto 🔴"}
                    </p>



                </div>


            </div>


        </div>


        `;


    });


}

document
.getElementById("buscar")
.addEventListener("input",function(){


    const texto = this.value.toLowerCase();



    const filtrados = personajes.filter(personaje=>


        personaje.name
        .toLowerCase()
        .includes(texto)


    );



    mostrarPersonajes(filtrados);



});
obtenerPersonajes();