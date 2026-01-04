function Notfound() { 

    return (
        <section className="d-flex justify-content-center align-items-center flex-column" style={ {
            fontFamily: "logofont",
            fontSize: "100px",
            height: "90vh"
        } }>
            <span className="text-center" style={ {
                textShadow: "-5px 10px 10px var(--mid), -10px 5px 10px var(--light)"
            } }>4O4</span>
            <h1 className="text-center" style={ {
                textShadow: "-5px 10px 10px var(--mid), -10px 5px 10px var(--light)"
            } }>Not Found</h1>
        </section>
    )
}

export default Notfound;