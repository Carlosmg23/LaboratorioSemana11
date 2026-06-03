function mostrarHerramienta(){

    const mensaje = `
        <div class="alert alert-success">
            Herramienta recomendada para pruebas de carga:
            <strong>Apache JMeter</strong>
        </div>
    `;

    document.getElementById("resultado").innerHTML = mensaje;
}