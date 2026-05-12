
const inputCamara = document.getElementById('input-camara');

inputCamara.addEventListener('change', function () {
    if (this.files && this.files[0]) {
        console.log("Foto capturada, redireccionando...");

        window.location.href = "hola.html";
    }
});