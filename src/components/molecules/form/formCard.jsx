export const FormCard = ({ title, side1, side2 }) => {

    return (
        <main className="midsigncontainer d-flex justify-content-center align-items-center">
            <section className="midsigncontainerbg">
            </section>
            <section className="signupcon">
                <section className="signupconheader d-flex justify-content-center align-items-center">
                    <h1>{ title }</h1>
                </section>
                <section className="row signform">
                    <article className="col-6 signupsecl">
                        <section className="signupwithsec">
                            {side1}
                        </section>
                    </article>
                    <article className="col-12 col-xxl-6 d-flex justify-content-center align-items-center signupsec2">
                        <section className="filldatasec">
                            {side2}
                        </section>
                    </article>
                </section>
            </section>
        </main>
    )
}

export default FormCard;