import logo from "../../assets/photo/logo/adidaslogo.png";
import twiticon from "../../assets/photo/sociallogo/twit.png";
import pinicon from "../../assets/photo/sociallogo/pin.png";
import instaicon from "../../assets/photo/sociallogo/insta.png";
import faceicon from "../../assets/photo/sociallogo/face.png";

import { useTranslation } from "react-i18next";


function Footer() { 
    const { t } = useTranslation();

    return (
        <footer className="footersec">
            <section className="row footerprandsocialrow">
                <section className="col-12 col-xl-3 footerprandsocial">
                    <div className="footerbrand w-100 d-flex justify-content-center align-items-center">
                        <img src={ logo } width="45%" alt="adidas logo"/>
                    </div>
                    <div
                        className="footersocial w-100 d-flex justify-content-center align-items-center">
                        <img src={ twiticon } width="5%" alt="twitter"/>
                        <img src={ pinicon } width="5%" alt="pinterest"/>
                        <img src={ instaicon } width="5%" alt="instagram"/>
                        <img src={ faceicon } width="5%" alt="facebook"/>
                    </div>
                </section>
                <section className="col-12 col-xl-9 order-xl-0" style={ { height: "100%", padding: "0px"} }>
                    <div className="row">
                        <article className="col-12 col-md-4 footerlinks h-100 ">
                            <h2>{ t(`footer.shop.title`)}</h2>
                            <ul type="none">
                                <li>{ t(`footer.shop.links.giftGuides`)}</li>
                                <li>{ t(`footer.shop.links.fanArt`) }</li>
                                <li>{ t(`footer.shop.links.blog`) }</li>
                                <li>{ t(`footer.shop.links.login`) }</li>
                                <li>{ t(`footer.shop.links.signUp`) }</li>
                                <li>{ t(`footer.shop.links.aboutUs`) }</li>
                            </ul>
                        </article>
                        <article className="col-12 col-md-4 footerlinks h-100">
                            <h2>{ t(`footer.business.title`)}</h2>
                            <ul type="none">
                                <li>{ t(`footer.business.links.delivery`) }</li>
                                <li>{ t(`footer.business.links.returns`) }</li>
                                <li>{ t(`footer.business.links.helpCenter`) }</li>
                                <li>{ t(`footer.business.links.guidelines`) }</li>
                                <li>{ t(`footer.business.links.copyright`) }</li>
                                <li>{ t(`footer.business.links.investorCenter`) }</li>
                                <li>{ t(`footer.business.links.contactUs`) }</li>
                            </ul>
                        </article>
                        <article className="col-12 col-md-4 footerlinks h-100">
                            <h2>{ t(`footer.onlineStore.title`)}</h2>
                            <ul type="none">
                                <li>{ t(`footer.onlineStore.links.sellOnline`) }</li>
                                <li>{ t(`footer.onlineStore.links.features`) }</li>
                                <li>{ t(`footer.onlineStore.links.examples`) }</li>
                                <li>{ t(`footer.onlineStore.links.websiteEditor`) }</li>
                                <li>{ t(`footer.onlineStore.links.onlineRetail`) }</li>
                                <li>{ t(`footer.onlineStore.links.e-commerceWebsite`) }</li>
                            </ul>
                        </article>
                    </div>
                </section>
            </section>
        </footer>
    )
}

export default Footer;