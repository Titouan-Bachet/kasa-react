import '../styles/Banner.css'

const Banner = ({ image, text, light }) => {
    return (
        <section className="banner">
            <img src={image} alt="" className="banner-image" />
            <div className={light ? "banner-overlay light" : "banner-overlay"}></div>
            {text && <h1 className="banner-text">{text}</h1>}
        </section>
    )
}

export default Banner