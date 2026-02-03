import { memo } from "react";


const NavButtons = memo(({ variant = "small", buttons, className }) =>{

    const variants = {
        small: "navButtons-small",
        big: "navButtons-big"
    }

    return (
        <section className={ variants[variant] + " " + (className?className:"") }>
            {buttons.map((button) => button)}
        </section>
    )
});


export default NavButtons;