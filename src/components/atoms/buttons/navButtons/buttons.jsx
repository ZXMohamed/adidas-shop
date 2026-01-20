import { Link } from "react-router";
import { Ntheme } from "../../../../theme/theme";
import { Heart, MessageCircleMore, Palette, ShoppingCart, Store } from "lucide-react";

export const buttons = {
    mode: <div key="0" onClick={ () => Ntheme.next() }><Palette size={25} strokeWidth={2} /></div>,
    love: <div key="1" ><Link to={"/loved"}><Heart size={ 25 } strokeWidth={ 2 } /></Link></div>,
    cart: <div key="2" ><Link to={"/cart"}><ShoppingCart size={25} strokeWidth={2} /></Link></div>,
    chat: <div key="3" ><MessageCircleMore size={25} strokeWidth={2} /></div>,
    store: <div key="4" ><Link to={ "/store" }><Store size={25} strokeWidth={2} /></Link></div>
}

export const buttonsStyle = {
    small: "floatbuttons-small",
    big: "floatbuttons-big"
}