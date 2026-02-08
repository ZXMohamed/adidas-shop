import React from 'react'
import NumberCircle from '../atoms/numberCircle';

function Steps({ current = 1, count = 1 }) {
    if (!current && !count) return <></>;
    return (
      <section className="relative flex items-center justify-around h-[20%]">

        <section className="absolute top-[40%] w-[75%] h-[10%] z-[-1] bg-transparent">
          <div
            className="h-full bg-primary transition-[width] animateMid"
            style={{ width: `${(current - 1) * 32}%` }}
          />
        </section>

        {[...Array(count).keys()].map((step) => {
          const active = step + 1 <= current;

          return (
            <NumberCircle value={step + 1} className={active ? "opacity-100" : "opacity-50"}/>
            // <div
            //   key={step}
            //   className={`
            //     z-10
            //     w-[15%] h-[75%]
            //     rounded-full
            //     bg-[var(--light)]
            //     flex items-center justify-center
            //     transition-opacity duration-500
            //     ${active ? "opacity-100" : "opacity-50"}
            //   `}
            // >
            //   <div
            //     className={`
            //       w-[80%] h-[80%]
            //       rounded-full
            //       bg-[var(--mid)]
            //       flex items-center justify-center
            //       transition-opacity duration-[2000ms]
            //       ${active ? "opacity-100" : "opacity-50"}
            //     `}
            //   >
            //     <div
            //       className={`
            //         w-[80%] h-[80%]
            //         rounded-full
            //         bg-[var(--light)]
            //         flex items-center justify-center
            //         text-[32px]
            //         font-numbers
            //         text-[var(--title)]
            //         transition-opacity duration-500
            //         ${active ? "opacity-100" : "opacity-50"}
            //       `}
            //     >
            //       {step + 1}
            //     </div>
            //   </div>
            // </div>
          );
        })}
      </section>
    )
}

export default Steps;