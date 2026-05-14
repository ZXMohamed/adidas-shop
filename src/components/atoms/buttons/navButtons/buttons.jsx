import { Link } from "react-router";
import { Heart, MessageCircleMore, Palette, ShoppingCart, Store } from "lucide-react";
import { toggleTheme } from "../../../../theme/theme";

export const buttons = {
    mode: <div key="0" onClick={ () => toggleTheme() } className="navButton hover:shadow-(--glass-button-pink) animateMid" >
        <Palette size={ 25 } strokeWidth={ 2 } />
    </div>,
    
    love: <Link key="1" to={ "/loved" } className="navButton hover:shadow-(--glass-button-violet) animateMid" >
        <Heart size={ 25 } strokeWidth={ 2 } />
    </Link>,
    
    cart: <Link key="2" to={ "/cart" } className="navButton hover:shadow-(--glass-button-orange) animateMid" >
        <ShoppingCart size={ 25 } strokeWidth={ 2 } />
    </Link>,
    
    chat: <div key="3" className="navButton " >
        <MessageCircleMore size={ 25 } strokeWidth={ 2 } />
    </div>,
    
    store: <Link key="4" to={ "/store" } className="navButton hover:shadow-(--glass-button-cyan) animateMid" >
        <Store size={ 25 } strokeWidth={ 2 } />
    </Link>
}