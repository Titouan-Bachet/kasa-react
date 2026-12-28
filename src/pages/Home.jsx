import Banner from "../components/Banner"
import bannerHome from "../assets/banner-home.jpg"
import Card from "../components/Card"
import '../styles/Home.css'

const Home = () => {
  return (
    <main>
      <Banner image={bannerHome} text="Chez vous, partout et ailleurs" />
       <section className="gallery">
      <Card
        id="c67ab8a7"
        title="Appartement cosy"
        cover="https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-20-1.jpg"
      />
            <Card
        id="c67ab8a7"
        title="Appartement cosy"
        cover="https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-20-1.jpg"
      />
            <Card
        id="c67ab8a7"
        title="Appartement cosy"
        cover="https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-20-1.jpg"
      />
            <Card
        id="c67ab8a7"
        title="Appartement cosy"
        cover="https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-20-1.jpg"
      />
            <Card
        id="c67ab8a7"
        title="Appartement cosy"
        cover="https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-20-1.jpg"
      />
            <Card
        id="c67ab8a7"
        title="Appartement cosy"
        cover="https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-20-1.jpg"
      />
            <Card
        id="c67ab8a7"
        title="Appartement cosy"
        cover="https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-20-1.jpg"
      />
      </section>
    </main>
  )
}

export default Home