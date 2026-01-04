import { memo } from "react";


const NavButtons = memo(({ appearance, buttons }) =>{

    return (
        <section className={ "floatbuttons " + appearance }>
            {buttons.map((button) => button)}
        </section>
    )
});


export default NavButtons;