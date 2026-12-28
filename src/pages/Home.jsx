import Banner from "../components/Banner"
import bannerHome from "../assets/banner-home.jpg"
import Card from "../components/Card"

const Home = () => {
  return (
    <main>
      <Banner image={bannerHome} text="Chez vous, partout et ailleurs" />
      <Card
        id="c67ab8a7"
        title="Appartement cosy"
        cover="https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-20-1.jpg"
      />
    </main>
  )
}

export default Home