import React, { useEffect, useState } from 'react'

function TimerLock({ count = 0, start = false, onTimeOut = () => { } }) {

    const [time, setTime] = useState(count);

    useEffect(() => { 
        let timer;
        if (start) {            
            let countdown = count;
            let timer = setInterval(() => {
                countdown -= 1;
                setTime(countdown);
                if (countdown <= 0) {
                    clearInterval(timer);
                    onTimeOut();
                }
            }, 1000);
        }
        return () => clearInterval(timer);        
    }, [start]);

    return (
        <span>{ time }</span>
    )
}

export default TimerLock