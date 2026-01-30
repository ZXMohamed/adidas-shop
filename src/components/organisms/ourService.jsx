import { useTranslation } from "react-i18next";
import { MapPinned, RulerDimensionLine, TreePine } from "lucide-react";

const OurService = () => {
  const { t } = useTranslation();

  return (
    <article className="mx-auto w-full bg-bg flex justify-center items-end">
      <section className="w-415 h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <ServiceItem variant="serviceStyle1" title={t("home.services.size.title")} description={t("home.services.size.description")} icon={<RulerDimensionLine size={80} strokeWidth={0.5} />} />
        <ServiceItem variant="serviceStyle2" title={t("home.services.materials.title")} description={t("home.services.materials.description")} icon={<TreePine size={80} strokeWidth={0.5} />} />
        <ServiceItem variant="serviceStyle3" title={t("home.services.inspiration.title")} description={t("home.services.inspiration.description")} icon={<MapPinned size={80} strokeWidth={0.5} />} />
      </section>
    </article>
  );
};

export default OurService;



function ServiceItem({ title, description, icon, variant }) {
  if (!title) return null;

  const variants = {
    serviceStyle1: {
      header: "serviceHeaderStyle1",
      body:"serviceBodyStyle1",
    },
    serviceStyle2: {
      header: "serviceHeaderStyle2",
      body:"serviceBodyStyle2",
    },
    serviceStyle3: {
      header:"serviceHeaderStyle3",
      body:"serviceBodyStyle3",
    }
  };

  return (
    <article className={`w-80 h-120 mx-auto text-primary-text  ${variants[variant].body}`}>
          <section className={ "h-[38%] w-full flex justify-center items-center text-title font-symbols " + variants[variant].header}>
        {icon}
        <h2 className="text-[28px] ml-4">{title}</h2>
      </section>

      <p className="mt-[15%] mx-auto w-[78%] text-center text-title text-[24px]">
        {description}
      </p>
    </article>
  );
}
