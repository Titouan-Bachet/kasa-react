import '../styles/Banner.css'

const Banner = ({ image, text }) => {
    return (
        <section className="banner">
            <img src={image} alt="" className="banner-image" />
            <div className="banner-overlay"></div>
            {text && <h1 className="banner-text">{text}</h1>}
        </section>
    )
}

export default Banner