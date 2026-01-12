import { memo } from "react";
import { useTranslation } from "react-i18next";


const About = memo(() => {
    const { t } = useTranslation();
    return (
        <article className="aboutsitesec d-flex justify-content-center align-items-center">
            <section className="aboutsite row">
                <aside className="col-12 col-xl-5 aboutimg"></aside>
                <aside
                    className="col-12 col-xl-7 abouttxt d-flex justify-content-center align-items-center">
                    <article className="abouttxtcon">
                        <h2 className="abouttxtheader">{ t(`home.about.title`)}</h2>
                        <br />
                        <p className="abouttext1">
                            { t(`home.about.description.part1`)}
                        </p>
                        <p className="abouttext2">
                            { t(`home.about.description.part2`)}
                        </p>
                        <p className="abouttext3">
                            { t(`home.about.description.part3`)}
                        </p>
                    </article>
                </aside>
            </section>
        </article>
    )
})

export default About