import { useTranslation } from "react-i18next";
import { MapPinned, RulerDimensionLine, TreePine } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import TiltCard from "../../animation/tiltCard";
import WordsPullUp from "../../animation/wordsUp";
import FadeInUpScale from "../../animation/fadeInUpScale";
import { motion } from "framer-motion";

const OurService = () => {
  const { t } = useTranslation();

  return (
    <article className="mx-auto w-full bg-bg flex justify-center items-end">
      <section className="w-415 h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <ServiceItem variant="style1" backGlowColor={"cyan"} title={t("home.services.size.title")} description={t("home.services.size.description")} icon={<RulerDimensionLine size={80} strokeWidth={0.5} />}/>
        <ServiceItem variant="style2" backGlowColor={"pink"} title={t("home.services.materials.title")} description={t("home.services.materials.description")} icon={<TreePine size={80} strokeWidth={0.5} />}/>
        <ServiceItem variant="style3" backGlowColor={"violet"} title={t("home.services.inspiration.title")} description={t("home.services.inspiration.description")} icon={<MapPinned size={80} strokeWidth={0.5}/>} />
      </section>
    </article>
  );
};

export default OurService;



const serviceItemHeaderClasses = cva("h-[38%] w-full flex justify-center items-center text-title font-symbols", {
    variants: {
      variant: {
        style1:"serviceHeaderStyle1",
        style2:"serviceHeaderStyle2",
        style3:"serviceHeaderStyle3"
      },
    }
});

const serviceItemBodyClasses = cva("w-80 h-120 mx-auto text-primary-text relative z-[5]", {
    variants: {
      variant: {
        style1:"serviceBodyStyle1",
        style2:"serviceBodyStyle2",
        style3:"serviceBodyStyle3"
      },
    }
});

const backGlow = cva("w-60 h-80 absolute top-[18%] left-[25%] z-0 rounded-full", {
    variants: {
      backGlowColor: {
        cyan:"bg-cyan shadow-[0px_0px_150px_20px_var(--color-cyan)]",
        violet:"bg-violet shadow-[0px_0px_150px_20px_var(--color-violet)]",
        pink:"bg-pink shadow-[0px_0px_150px_20px_var(--color-pink)]"
      },
    }
});

function ServiceItem({ title, description, icon, variant, className, backGlowColor }) {

  return (
    <FadeInUpScale>
      <div className="relative">
        <motion.div animate={{scale: [1,0.8,1]}} transition={{duration: 5, repeat: Infinity}} className={cn(backGlow({backGlowColor}))} />
        <TiltCard>
          <article className={cn(serviceItemBodyClasses({variant}),className)}>
                <section className={ cn(serviceItemHeaderClasses({variant}))}>
              {icon}
              <h2 className="text-[28px] ml-4">{title}</h2>
            </section>

            <p className="mt-[15%] mx-auto w-[78%] flex flex-wrap justify-center items-center [&>span]:text-center [&>span]:text-title [&>span]:text-[24px]">
              <WordsPullUp text={description}></WordsPullUp>
            </p>
          </article>
        </TiltCard>
      </div>
    </FadeInUpScale>
  );
}
