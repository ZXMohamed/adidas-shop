import { Link } from "react-router";
import { Ntheme } from "../../../../theme/theme";

export const buttons = {
    mode: <div key="0" onClick={ () => Ntheme.next() }>&#xf042;</div>,
    love: <div key="1" >&#xf004;</div>,//$useNav
    cart: <div key="2" >&#xf217;</div>,//$useNav
    chat: <div key="3" >&#xf4ad;</div>,//$useNav
    store: <div key="4" ><Link to={ "/store" }>&#xf468;</Link></div>
}

export const buttonsStyle = {
    small: "floatbuttons-small",
    big: "floatbuttons-big"
}