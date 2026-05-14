import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useGetAdsQuery } from "../../../state/server/ads";
import Loading from "../../atoms/loading";
import { adidasLogo } from "../../../assets/photo/images";
import Label from "../../atoms/label";
import Login from "./login";
import { cn } from "../../../lib/utils";


const Hero = () => {

    const { t } = useTranslation();

    const { data: ads, isSuccess: adsSuccess, isError: adsError, isLoading: adsLoading, error: adsErrorMessages } = useGetAdsQuery();

    const ui = useSelector(store => store.ui);

    return (
        <>
            <header className={ cn("mx-auto w-full relative top-0 bg-bg transition-[height] animateSlow ", ui.showLoginForm ? "h-[93vh]" : "h-auto sm:h-[700px]" )}>
                <section className={ cn("max-sm:pb-10 h-full flex-col bg-[linear-gradient(310deg,var(--color-opacityDark)_0%_100%),var(--mainBG)] bg-center bg-no-repeat bg-fixed max-xl:bg-cover flex animateSlow w-full transition-[border-radius,background-size]", ui.showLoginForm ? "rounded-0 bg-[length:150%_150%]" : "sm:rounded-[0%_0%_100%_0%] bg-[length:100%_100%]" )}>
                    <section className="h-[210px] mt-[2%] ml-0 sm:ml-10 mr-auto">
                        <img src={ adidasLogo } width={800} height={861} className="w-30 sm:w-50" alt='adidas store logo' decoding="async" loading="eager" fetchPriority="high"/>
                    </section>
                    <h1 className="px-10 text-white font-[brand] text-[36px] sm:text-[50px] text-left max-sm:text-center w-full">{t(`home.hero.store.title`)}</h1>
                    { adsLoading && <Loading/>}
                    { adsSuccess && <h2 className="px-10 text-white font-[brand] text-[24px] sm:text-[30px] text-left max-sm:text-center w-full">{t(`home.hero.newProduct.title`)}</h2> }
                    { adsSuccess && <img src={ ads?.newmodel?.photo } alt={ ads?.newmodel?.name } fetchPriority="high" className={ cn("absolute right-0 lg:right-15 bottom-[-90px] xl:bottom-[-130px] animateSlow max-sm:hidden transition-[width,opacity]", ui.showLoginForm ? "w-1 opacity-1" : "sm:w-[500px] md:w-[550px] lg:w-[600px] xl:w-[700px] 2xl:w-[800px] opacity-100") } /> }
                    { adsError && <Label title={t(`label.error`)} message={adsErrorMessages} className={"bg-error"}/>}
                </section>
                <Login/>
            </header>

        </>
    )
}

export default Hero;