import { memo } from "react";


const About = memo(() => {
    return (
        <section className="aboutsitesec d-flex justify-content-center align-items-center">
            <section className="aboutsite row">
                <aside className="col-12 col-xl-5 aboutimg"></aside>
                <aside
                    className="col-12 col-xl-7 abouttxt d-flex justify-content-center align-items-center">
                    <article className="abouttxtcon">
                        <h2 className="abouttxtheader">Fashion Shoes</h2>
                        <br />
                        <p className="abouttext1">
                            your new style can be more attractive you can try to
                            buy one of our product and we sure you will love It
                            because we use
                            best material and best price.
                        </p>
                        <p className="abouttext2">
                            Here you can know about the new styles of Shoes from
                            adidas and buy the suitable Shoes for you
                            <span className="abouttext2stylepart">(Best value Best
                                choose)</span>.
                        </p>
                        <p className="abouttext3">
                            Now no more <span className="abouttext3stylepart">big size
                                problem</span> we offer all sizes and you can
                            get this in any country.
                        </p>
                    </article>
                </aside>
            </section>
        </section>
    )
})

export default About