import { useTranslation } from "react-i18next";
import WordsPullUp from "../../animation/wordsUp";
import { motion } from "framer-motion";


const About = () => {
    const { t } = useTranslation();
    return (
        <article className=" mx-auto max-w-full max-md:py-20 py-40 bg-bg flex justify-center items-center">
            <section className="relative w-[1400px] max-sm:h-[500px] h-[652px] grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden " >

                <aside className="relative z-10 block lg:col-span-5 bg-[url:var(--aboutBG)] bg-no-repeat bg-[length:50%_100%] ltr:2xl:bg-[position:left_15%_center] rtl:2xl:bg-[position:right_0%_center] ltr:bg-[position:left_0%_center] rtl:bg-[position:right_0%_center] bg-fixed max-lg:w-full max-lg:bg-[length:100%_100%]"/>

                <aside className="max-lg:absolute top-0 col-span-12 lg:col-span-7 bg-primary max-lg:h-full" >
                    <section className="relative h-full w-full flex justify-center items-center ">
                        <section className="relative z-[10] px-10 py-15 h-full lg:h-[98%]! w-full lg:w-[98%]! bg-primary-opacity lg:bg-primary ltr:rounded-tr-2xl ltr:rounded-br-2xl rtl:rounded-tl-2xl rtl:rounded-bl-2xl max-xl:overflow-y-scroll">
                            
                            <h2 className="flex [&>span]:font-header [&>span]:text-[36px] [&>span]:sm:text-[60px] [&>span]:font-[900] [&>span]:text-primary-text drop-shadow-md pt-[3%] pb-[1%]"><WordsPullUp text= {t(`home.about.title`)}/></h2>

                            <p className="aboutParagraph mb-[3%]"><WordsPullUp text= {t(`home.about.description.part1`)}/></p>

                            <p className="aboutParagraph mb-[3%]"><WordsPullUp text= {t(`home.about.description.part2`)}/></p>

                            <p className="aboutParagraph"><WordsPullUp text= {t(`home.about.description.part3`)}/></p>
                            
                        </section>

                        <motion.div animate={{x: [0, 0, 740, 740, 0],y: [740, 0, 0, 740, 740]}} transition={{duration: 5, ease:"easeInOut", repeat: Infinity}} className="w-2 h-2 absolute top-0 left-0 z-0 rounded-full bg-violet shadow-[0px_0px_50px_100px_var(--color-violet)]"/>
                        <motion.div animate={{x: [740, 740, 0, 0, 740],y: [0, 740, 740, 0, 0]}} transition={{duration: 5, ease:"easeInOut", repeat: Infinity}} className="w-2 h-2 absolute top-0 left-0 z-0 rounded-full bg-pink shadow-[0px_0px_50px_100px_var(--color-pink)]"/>
                        <motion.div animate={{x: [740, 0, 0, 740, 740],y: [740, 740, 0, 0, 740]}} transition={{duration: 5, ease:"easeInOut", repeat: Infinity}} className="w-2 h-2 absolute top-0 left-0 z-0 rounded-full bg-cyan shadow-[0px_0px_50px_100px_var(--color-cyan)]"/>
                        <motion.div animate={{x: [0, 740, 740, 0, 0],y: [0, 0, 740, 740, 0]}} transition={{duration: 5, ease:"easeInOut", repeat: Infinity}} className="w-2 h-2 absolute top-0 left-0 z-0 rounded-full bg-orange shadow-[0px_0px_50px_100px_var(--color-orange)]"/>
                    </section>
                </aside>

            </section>
        </article>
    )
}

export default About