async function procesarYSubir(input) {
    if (!input.files || !input.files[0]) return;
    const archivo = input.files[0];
    console.log("Analizando imagen: " + archivo.name);
    if (!archivo.type.startsWith('image/')) {
        alert("El archivo seleccionado no es una imagen válida.");
        return;
    }
    try {
        const gps = await exifr.gps(archivo);
        const fechaTexto = new Date().toISOString().split('T')[0];
        const lector = new FileReader();
        
        lector.onload = function(e) {
            localStorage.setItem('fotoBache', e.target.result);
            if(gps && gps.latitude && gps.longitude) {
                const infoBache = {fecha: fechaTexto, latitud: gps.latitude,longitud: gps.longitude, nombreFoto: archivo.name };
                console.log("Tenemos todo. Guardando y avanzando...");
                localStorage.setItem('datosDelBache', JSON.stringify(infoBache));
                window.location.href = 'hola.html'; 
            } else {
                
                const infoParcial = {
                    fecha: fechaTexto, // También guardamos la fecha de subida aquí
                    latitud: null,
                    longitud: null,
                    nombreFoto: archivo.name
                };
                
                localStorage.setItem('datosDelBache', JSON.stringify(infoParcial));
                
                alert("La foto no tiene ubicación GPS. Por favor, selecciona el lugar en el mapa.");
                window.location.href = 'mapa.html'; 
            }
        };

        lector.readAsDataURL(archivo);

    } catch(error) {
        console.error("Error técnico al procesar:", error);
        alert("Ocurrió un problema al tratar de leer esta foto. Intenta con otra o tómala de nuevo.");
    }
}
