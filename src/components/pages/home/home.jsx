import Hero from "../../organisms/hero/hero";
import Welcome from "../../organisms/welcome";
import About from "../../organisms/about";
import OurService from "../../organisms/ourService";
import LastProducts from "../../organisms/lastProducts";
import NewProduct from "../../organisms/newProduct";
import OurPartners from "../../organisms/ourPartners";



function Home() {

    return (
        <>
            <Hero />
            <Welcome/>
            <About />
            <OurService />
            <LastProducts />
            <NewProduct />
            <OurPartners />
        </>
    )
}

export default Home;