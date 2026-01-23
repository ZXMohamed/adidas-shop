import React from 'react'

function Steps({ current = 1, count = 1 }) {
    if (!current && !count) return <></>;
    return (
        <section className="stepscon d-flex justify-content-around align-items-center position-relative">
            <section>
                <div className="stepsbar h-100" style={ { width: (current - 1) * 32 + "%" } }></div>
            </section>
            { [...Array(count).keys()].map((step) => {              
                const opacity = step + 1 <= current ? "opacity(100%)" : "opacity(50%)";
                return <div key={ step } style={ { filter: opacity } }>
                    <div style={ { filter: opacity } }>
                        <div style={ { filter: opacity } }>
                            { step + 1 }
                        </div>
                    </div>
                </div>;
            }
            )}
        </section>
    )
}

export default Steps;