import Header from '../components/Header.jsx'
import Sidenav from '../components/Sidenav.jsx'
import Footer from '../components/Footer.jsx'
import { Outlet, useLocation } from "react-router"

export default function RootLayout() {
    const location = useLocation();

    return (
        <div className="layout">
            <Header/>
            <Sidenav/>
            <main className="main">
                <Outlet/>
            </main>
            <Footer/>
        </div>
    )
}