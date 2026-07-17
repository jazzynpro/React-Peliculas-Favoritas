
import './App.css'
import { useState } from 'react'

//Componente Pelicula 
function Pelicula({titulo}){
  const[esFavorita, setEsFavorita] = useState(false);
return(
  <div style={{border: '1px solid gray', 
              padding: '10px', 
              margin: '5px',
              cursor: 'pointer' 
              }}
              onClick={() => setEsFavorita(!esFavorita)}
              >
                <p style={{margin: 0 }}>
                  {titulo}{esFavorita ? "⭐" : ""}
                </p>
  </div>
)
}

function App() {
  const [peliculas, setPeliculas] = useState([
    'Batman el caballero de la noche',
    'Orgullo y prejuicio',
    'Proyecto Hail Mary',
    'Your name'
  ]);
  const [nuevaPelicula, setNuevaPelicula] = useState('');

  //Funcion para anadir pelicula
  function agregarPelicula(){
    if(nuevaPelicula.trim() === ''){
      return;
    }else{
      setPeliculas([...peliculas, nuevaPelicula]);
      setNuevaPelicula('');
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}> 
      <h1>Mis Películas Favoritas</h1> 
      <div style={{ marginBottom: '15px' }}> 
        <input 
          type='text' 
          value={nuevaPelicula} 
          onChange={(e) => setNuevaPelicula(e.target.value)} 
          placeholder='Nueva película...' 
          style={{ padding: '8px', marginRight: '5px', width: '70%' }} 
        /> 
        <button onClick={agregarPelicula}>Agregar</button> 
      </div> 
 
      {peliculas.map((pelicula, indice) => { 
        return <Pelicula key={indice} titulo={pelicula} /> 
      })} 
    </div>
  )
}

export default App
