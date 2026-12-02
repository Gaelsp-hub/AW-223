
// Servidor Backend 
const URL= "http://127.0.0.1:5000"

//servicio 1: Petición para consulta 
export const obtenerEstudiantes = async () => {
        const respuesta = await fetch(`${URL}/consultarAlumnos`);
        if(!respuesta.ok){
            throw new Error("Error al obtener los estudiantes");
        }
        return await respuesta.json();
}

//Servicio 2:Peticion para guardar al alumno
export const agregarEstudiante= async(nombre, carrera)=>{
    const formData = new FormData();
    formData.append("txtNombre", nombre);
    formData.append("txtCarrera", carrera);

    const respuesta = await fetch(`${URL}/guardarAlumno`, {
        method: "POST",
        body: formData
    });
    if(!respuesta.ok){
        throw new Error("Error al guardar el estudiante");
    }
    return await respuesta.json();
}

//servicio 3: Petición para eliminar al alumno
export const eliminarEstudiante = async (id) => {
    const respuesta = await fetch(`${URL}/eliminarAlumno/${id}`, {
        method: "DELETE"
    });
    if(!respuesta.ok){
        throw new Error("Error al eliminar el estudiante");
    }
    return await respuesta.json();
}