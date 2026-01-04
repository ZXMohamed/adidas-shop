import { memo, useEffect, useRef, useState } from "react";

import newModelArrowImg from "../../assets/photo/newproduct/arrow.png"
import OutlineLink from "../atoms/buttons/outlineLink";



const Newproduct = memo(({ adds, addsphotos }) => {

    const [isAddsVideoMuted, setIsAddsVideoMuted] = useState(true);
    const [statistics, setStatistics] = useState(true);

    const video = useRef()

    useEffect(() => {
        if (adds.newmodel) {
            const statistics = [];
            Object.keys(adds.newmodel.Statistics).map((val, inx) => {
                statistics.push(
                    <div key={ inx }>
                        <div>
                            <div>
                                <h4>{ adds.newmodel.Statistics[val] }</h4>
                            </div>
                        </div>
                        <h3>{ val }</h3>
                    </div>
                )
            })
            setStatistics(statistics);
        }
        video.current.play().catch(() => { });
    }, [adds, addsphotos])

    return (
        <section className="newproductsec">
            <video ref={ video } preload="metadata" src={ addsphotos[1] } id="newmodelvideo" loop muted={ isAddsVideoMuted }></video>
            <section className="newproduct">
                <section className="newproductheader">
                    <h2 className="newproducttitle">{ adds?.newmodel?.name }</h2>
                    <div className="newproductaudio">
                        <hr size="5px" style={ { backgroundColor: "white!important" } } />
                        <button id="videomutebtn" onClick={ () => { setIsAddsVideoMuted(!isAddsVideoMuted) } }>{ isAddsVideoMuted ? <>&#xf028;</> : <>&#xf6a9;</> }</button>
                    </div>
                </section>
                <section id="newmodelstat" className="newproductstatics">
                    { statistics }
                    <aside></aside>
                </section>
                <section className="newproductdes2">
                    <p  className="des1">{ adds?.newmodel?.description?.des1 }</p>
                    <img  className="des1arrow" src={ newModelArrowImg } alt='adidas arrow img' width="4%" />
                    <p className="des2">{ adds?.newmodel?.description?.des2 }</p>
                    <img  className="des2arrow" src={ newModelArrowImg } alt='adidas arrow img' width="4%" />
                    <div className="newproductw">
                        <div className="newproductp" style={ { backgroundImage: "url('" + addsphotos[0] + "')" } }></div>
                        <div className="newproductss"></div>
                    </div>
                    <img className="des3arrow" src={ newModelArrowImg } alt='adidas arrow img' width="4%" />
                    <p className="des3">{ adds?.newmodel?.description?.des3 }</p>
                </section>
                <OutlineLink to={ { pathname: "/store/" + adds?.newmodel?.name.replaceAll(" ", "_") + "/view",  search: "?id=" + adds?.newmodel?.pid  } } title={"See More"}/>
            </section>
        </section>
    )
})


export default Newproduct;