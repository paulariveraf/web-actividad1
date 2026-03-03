import TarjetaProducto from "./TarjetaProducto"

function App(){
  return (
    <div>
      <TarjetaProducto nombre = "Hamburguesa Rustick"
      descripcion="carne 70% res y 30% cerdo, vegetales frescos y caramelizados, tocineta y huevo, con salsa de la casa" precio={22000}/>
    </div>
  );
}

export default App;
