import Banner from "../components/Banner"
import bannerHome from "../assets/banner-home.jpg"
import Card from "../components/Card"
import '../styles/Home.css'
import { useState, useEffect } from "react"



const Home = () => {
    const [properties, setProperties] = useState([])
    useEffect(() => {
        const fetchProperties = async () => {
            const response = await fetch('http://localhost:8080/api/properties')
            const listProperties = await response.json()
            setProperties(listProperties)
        }

        fetchProperties()
    }, [])

    return (
        <main>
            <Banner image={bannerHome} text="Chez vous, partout et ailleurs" />
            <section className="gallery">
                {properties.map((property) => (
                    <Card
                        key={property.id}
                        id={property.id}
                        title={property.title}
                        cover={property.cover}
                    />
                ))}
            </section>
        </main>
    )
}

export default Home