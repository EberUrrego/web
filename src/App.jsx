
import './App.css'
import { useEffect, useState } from 'react'
import axios from "axios"

import Login from './componentes/Logins/Login';
import { BrowserRouter, Route, Routes } from 'react-router';

import Dashboard from './componentes/dashboard/Dashboard';
import Register from "./componentes/Logins/Register";
import Cuentas from './componentes/cuentas/Cuentas';
import Transacciones from './componentes/transacciones/Transacciones';
import Reportes from './componentes/reportes/Reportes';
import Prestamos from './componentes/prestamos/Prestamos';



function App() {
   

  return (
    
    <BrowserRouter>

    <Routes>
      
      <Route path ="/" element= {<Login />}/>
      <Route path ="/dashboard" element= {<Dashboard />}/>
      <Route path="/register" element={<Register />} />
      <Route path="/cuentas" element={<Cuentas />} />
      <Route path="/transacciones" element={<Transacciones />} />
      <Route path="/prestamos" element={<Prestamos />} />
      <Route path="/reportes" element={<Reportes />} /> 



    </Routes>
    
    
    
    </BrowserRouter>
      

    )
  }


export default App;



//   const [data, setData] = useState ([]);

//   useEffect(()=> {

// // fetch ("https://jsonplaceholder.typicode.com/todos")

// // .then(response => response.json())
// // .then(json => setData(json))
// // .catch(error =>console.log(error))

// axios.get ("https://jsonplaceholder.typicode.com/todos")
// .then ((response)=> setData(response.data))
// .catch((error)=> console.log (error))




// //   }, [])


// {/* <h1>Llamado de api publica</h1>

// <ul id = "containerBox" >  
    
//     { 

//       data.map((item)=> (

//         <li id="cardContainer"> {item.title} </li>

//       ))

//     }


//     </ul> */}




{/* 
        <h1>  Componentes App. jsx </h1>

         <div className='Container'>



        </div>     

        <Login Valor = {"Hola"}/> */}