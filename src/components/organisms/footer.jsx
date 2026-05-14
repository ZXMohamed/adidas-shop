import { useTranslation } from "react-i18next";
import { adidasLogo, faceBook, instagram, pinterest, twitter } from "../../assets/photo/images";


function Footer() { 
    const { t } = useTranslation();

    return (
        <footer className="mx-auto overflow-hidden bg-[url('../assets/photo/bg/secondaryBG.webp')] bg-center bg-cover bg-fixed">
            <section className="flex items-center max-xl:flex-wrap pt-10 pb-5 px-5 bg-muted-opacity">
                <section className="w-[25%] ltr:xl:border-r rtl:xl:border-l xl:border-primary xl:border-solid max-xl:w-full max-xl:pb-20 max-xl:pt-10">
                    <div className=" w-full flex justify-center items-center mb-2">
                        <img src={ adidasLogo } className="w-60" alt="adidas logo"/>
                    </div>
                    <div className="flex justify-center items-center gap-[5%] xl:gap-[10%]">
                        <a href=""><img src={ twitter } className="w-8" alt="twitter"/></a>
                        <a href=""><img src={ pinterest } className="w-8" alt="pinterest"/></a>
                        <a href=""><img src={ instagram } className="w-8" alt="instagram"/></a>
                        <a href=""><img src={ faceBook } className="w-8" alt="facebook"/></a>
                    </div>
                </section>
                <section className="w-full grid xl:grid-cols-12 gap-4 sm:px-10">
                    <article className="col-span-4">
                        <h2 className="bg-accent text-primary-text px-3  mb-3">{ t(`footer.shop.title`)}</h2>
                        <ul type="none" className="flex flex-col gap-y-2 mx-6 text-primary-text">
                            <li><a href="">{ t(`footer.shop.links.giftGuides`)}</a></li>
                            <li><a href="">{ t(`footer.shop.links.fanArt`) }</a></li>
                            <li><a href="">{ t(`footer.shop.links.blog`) }</a></li>
                            <li><a href="">{ t(`footer.shop.links.login`) }</a></li>
                            <li><a href="">{ t(`footer.shop.links.signUp`) }</a></li>
                            <li><a href="">{ t(`footer.shop.links.aboutUs`) }</a></li>
                        </ul>
                    </article>
                    <article className="col-span-4">
                        <h2 className="bg-accent text-primary-text px-3  mb-3">{ t(`footer.business.title`)}</h2>
                        <ul type="none" className="flex flex-col gap-y-2 mx-6 text-primary-text">
                            <li><a href="">{ t(`footer.business.links.delivery`) }</a></li>
                            <li><a href="">{ t(`footer.business.links.returns`) }</a></li>
                            <li><a href="">{ t(`footer.business.links.helpCenter`) }</a></li>
                            <li><a href="">{ t(`footer.business.links.guidelines`) }</a></li>
                            <li><a href="">{ t(`footer.business.links.copyright`) }</a></li>
                            <li><a href="">{ t(`footer.business.links.investorCenter`) }</a></li>
                            <li><a href="">{ t(`footer.business.links.contactUs`) }</a></li>
                        </ul>
                    </article>
                    <article className="col-span-4">
                        <h2 className="bg-accent text-primary-text px-3  mb-3">{ t(`footer.onlineStore.title`)}</h2>
                        <ul type="none" className="flex flex-col gap-y-2 mx-6 text-primary-text">
                            <li><a href="">{ t(`footer.onlineStore.links.sellOnline`) }</a></li>
                            <li><a href="">{ t(`footer.onlineStore.links.features`) }</a></li>
                            <li><a href="">{ t(`footer.onlineStore.links.examples`) }</a></li>
                            <li><a href="">{ t(`footer.onlineStore.links.websiteEditor`) }</a></li>
                            <li><a href="">{ t(`footer.onlineStore.links.onlineRetail`) }</a></li>
                            <li><a href="">{ t(`footer.onlineStore.links.e-commerceWebsite`) }</a></li>
                        </ul>
                    </article>
                </section>
            </section>
            <section className="text-center text-primary-text py-1 bg-accent">
                { t(`footer.copyRights.title`) }
            </section>
        </footer>
    )
}

export default Footer;