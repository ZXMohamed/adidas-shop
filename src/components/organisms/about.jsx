import { useTranslation } from "react-i18next";


const About = () => {
    const { t } = useTranslation();
    return (
        <article className=" mx-auto max-w-full max-md:py-20 py-40 bg-bg flex justify-center items-center">
        <section className="relative w-[1400px] max-sm:h-[500px] h-[652px] grid grid-cols-1 lg:grid-cols-12">

            <aside className="block lg:col-span-5 bg-[url('../assets/photo/bg/aboutBG.webp')] bg-no-repeat bg-[length:50%_100%] ltr:2xl:bg-[position:left_15%_center] rtl:2xl:bg-[position:right_0%_center] ltr:bg-[position:left_0%_center] rtl:bg-[position:right_0%_center] bg-fixed max-lg:w-full max-lg:bg-[length:100%_100%]"/>

            <aside className="max-lg:absolute top-0 col-span-12 lg:col-span-7 flex justify-center items-center bg-primary-opacity max-lg:h-full max-xl:overflow-y-scroll " >
            <article className="w-[85%] h-[80%] ml-[5%]">
                <h2 className="text-[36px] sm:text-[60px] font-[900] text-primary-text drop-shadow-md mt-[3%] mb-[1%]">
                {t(`home.about.title`)}
                </h2>

                <p className="w-[90%] text-[18px] sm:text-[24px] text-primary-text mb-[3%]">
                {t(`home.about.description.part1`)}
                </p>

                <p className="w-[90%] text-[18px] sm:text-[24px] text-primary-text mb-[3%]">
                {t(`home.about.description.part2`)}
                </p>

                <p className="w-[90%] text-[18px] sm:text-[24px] text-primary-text">
                {t(`home.about.description.part3`)}
                </p>
            </article>
            </aside>

        </section>
        </article>
    )
}

export default About