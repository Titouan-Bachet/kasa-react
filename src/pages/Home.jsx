import Banner from "../components/Banner"
import bannerHome from "../assets/banner-home.jpg"
import Card from "../components/Card"
import '../styles/Home.css'
import { useState } from "react"


const Home = () => {
    const [properties, setProperties] = useState([])

    return (
        <main>
            <Banner image={bannerHome} text="Chez vous, partout et ailleurs" />
            <section className="gallery">

            </section>
        </main>
    )
}

export default Home