import React from 'react'
import NumberCircle from '../atoms/numberCircle';

function Steps({ current = 1, count = 1 }) {
    if (!current && !count) return <></>;
    return (
      <section className="relative flex items-center justify-around gap-x-4 xs:gap-x-10 sm:gap-x-20 h-[20%]">

        <section className={ "absolute top-[40%] left-[35px] right-[35px] sm:left-[50px] sm:right-[50px] w-[75%] h-[10%] z-[-1] bg-transparent max-sm:hidden" }>
          <div
            className="h-full bg-primary transition-[width] animateMid"
            style={{ width: `${(current - 1) * 180}px` }}
          />
        </section>

        {[...Array(count).keys()].map((step) => {
          const active = step + 1 <= current;

          return (
            <NumberCircle value={step + 1} className={active ? "opacity-100" : "opacity-50"}/>

          );
        })}
      </section>
    )
}

export default Steps;