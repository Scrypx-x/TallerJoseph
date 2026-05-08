const URL = 'https://fakestoreapi.com/users';

const contenedor = document.getElementById('contenedor');
const inputBuscador = document.getElementById('input-buscador');
const btnBuscar = document.getElementById('btn-buscar');

let usuarios = [];

// MOSTRAR USUARIOS
function pintarUsuarios(listaUsuarios) {

    contenedor.innerHTML = listaUsuarios.map(usuario => {

        return `
            <div class="card">

                <div class="avatar">
                    ${usuario.name.firstname.charAt(0).toUpperCase()}
                </div>

                <h2 class="nombre">
                    ${usuario.name.firstname} ${usuario.name.lastname}
                </h2>

                <p class="info">
                    <span class="label">ID:</span>
                    ${usuario.id}
                </p>

                <p class="info">
                    <span class="label">Usuario:</span>
                    ${usuario.username}
                </p>

                <p class="info">
                    <span class="label">Email:</span>
                    ${usuario.email}
                </p>

                <p class="info">
                    <span class="label">Teléfono:</span>
                    ${usuario.phone}
                </p>

                <p class="info">
                    <span class="label">Ciudad:</span>
                    ${usuario.address.city}
                </p>

            </div>
        `;

    }).join('');

}

// OBTENER USUARIOS
async function obtenerUsuarios() {

    try {

        const respuesta = await fetch(URL);

        if (!respuesta.ok) {
            throw new Error('No se pudieron obtener los usuarios');
        }

        usuarios = await respuesta.json();

        pintarUsuarios(usuarios);

    } catch (error) {

        console.error('Error:', error.message);

    }

}

// BUSCADOR
btnBuscar.addEventListener('click', () => {

    const texto = inputBuscador.value.toLowerCase().trim();

    const usuarioEncontrado = usuarios.filter(usuario => {

        const nombreCompleto = `
            ${usuario.name.firstname} 
            ${usuario.name.lastname}
        `.toLowerCase();

        return (
            nombreCompleto.includes(texto) ||
            usuario.id.toString() === texto
        );

    });

    // SI NO EXISTE
    if (usuarioEncontrado.length === 0) {

        contenedor.innerHTML = `
            <h2 style="color:white;">
                Usuario no encontrado
            </h2>
        `;

        return;
    }

    pintarUsuarios(usuarioEncontrado);

});

// CARGAR
obtenerUsuarios();