import { memo, useEffect, useRef, useState } from "react";
import newModelArrowImg from "../../assets/photo/newproduct/arrow.png"
import OutlineLink from "../atoms/buttons/outlineLink";
import { useTranslation } from "react-i18next";
import { Volume2, VolumeX } from "lucide-react";
import { useGetAdsQuery } from "../../state/server/ads";



const NewProduct = () => {
    const { t } = useTranslation();
    const { data, isSuccess, isError, isLoading } = useGetAdsQuery();
    const [isAddsVideoMuted, setIsAddsVideoMuted] = useState(true);

    const video = useRef()

    useEffect(() => {
        video.current.play().catch(() => { 
            //$error msg
        });
    },[])

    return (
        <article className="newproductsec">
            <video ref={ video } preload="metadata" src={ data?.newmodel?.video } id="newmodelvideo" loop muted={ isAddsVideoMuted }></video>
            <section className="newproduct">
                <section className="newproductheader">
                    <h2 className="newproducttitle">{ data?.newmodel?.name }</h2>
                    <div className="newproductaudio">
                        <hr size="5px" style={ { backgroundColor: "white!important" } } />
                        <button id="videomutebtn" onClick={ () => { setIsAddsVideoMuted(!isAddsVideoMuted) } }>{ isAddsVideoMuted ? <VolumeX size={35} strokeWidth={2}/> : <Volume2 size={35} strokeWidth={2}/> }</button>
                    </div>
                </section>
                <section id="newmodelstat" className="newproductstatics">
                    { data?.newmodel?.Statistics && Object.keys(data?.newmodel?.Statistics).map((val, inx) =>
                        <div key={ inx }>
                            <div>
                                <div>
                                    <h4>{ data?.newmodel?.Statistics[val] }</h4>
                                </div>
                            </div>
                            <h3>{ val }</h3>
                        </div>
                        
                    )}
                    <aside></aside>
                </section>
                <section className="newproductdes2">
                    <p  className="des1">{ data?.newmodel?.description?.des1 }</p>
                    <img  className="des1arrow" src={ newModelArrowImg } alt='adidas arrow img' width="4%" />
                    <p className="des2">{ data?.newmodel?.description?.des2 }</p>
                    <img  className="des2arrow" src={ newModelArrowImg } alt='adidas arrow img' width="4%" />
                    <div className="newproductw">
                        <div className="newproductp" style={ { backgroundImage: "url('" + data?.newmodel?.photo + "')" } }></div>
                        <div className="newproductss"></div>
                    </div>
                    <img className="des3arrow" src={ newModelArrowImg } alt='adidas arrow img' width="4%" />
                    <p className="des3">{ data?.newmodel?.description?.des3 }</p>
                </section>
                <OutlineLink to={ { pathname: "/store/" + data?.newmodel?.name.replaceAll(" ", "_") + "/view",  search: "?id=" + data?.newmodel?.pid  } } title={t(`home.newProduct.buttons.seeMore.title`)}/>
            </section>
        </article>
    )
}


export default NewProduct;