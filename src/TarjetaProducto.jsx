import React from "react"
import producto1 from "./producto1.png";

function TarjetaProducto({ nombre, descripcion, precio }) {
    return(
        <div className='producto'>
            <div className='icono'><img src={producto1} alt="producto"/></div>
            <h2>{nombre}</h2>
            <p>{descripcion}</p>
            <h3>$ {precio}</h3>
            <button>Agregar al pedido</button>
        </div>
    );
}

export default TarjetaProducto;