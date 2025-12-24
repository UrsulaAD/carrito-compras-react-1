import { Navigate, Route, Routes } from "react-router-dom"
import { NavBar } from "./components/NavBar"
import { ComprasPage } from "./pages/ComprasPage"
import { CarritoPage } from "./pages/CarritoPage"
import { ProductosProvider } from "./context/ProductosProvider"
import { CarritoProvider } from "./context/CarritoProvider"

export const CaritoApp = () => {
    return (
        <ProductosProvider>
            <CarritoProvider>
                <NavBar></NavBar>
                <div className="container">
                    <Routes>
                        <Route path="/" element={<ComprasPage></ComprasPage>}></Route>
                        <Route path="/carrito" element={<CarritoPage></CarritoPage>}></Route>
                        <Route path="/*" element={<Navigate to='/' />}></Route>
                    </Routes>
                </div>
            </CarritoProvider>
        </ProductosProvider>
    )
}


{/* <Routes>
        <Route path='/' element={<Home></Home> }></Route>
        <Route path='/about' element={<Contact></Contact> }></Route>
        <Route path='/contact' element={<About></About>}></Route>
        <Route path='/*' element={ <Navigate to='/' />}></Route>
        {/* Esto ultimo para que en caso que no se seleccione nada
        ir navegando */}
    // </Routes> */}