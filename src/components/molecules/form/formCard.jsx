export const FormCard = ({ title, side1, side2 }) => {

    return (
        <article className="relative flex justify-center items-center h-auto 2xl:h-[919px]">
            <section className="w-full h-full flex justify-center items-center bg-[url('../assets/photo/bg/mainBG.webp')] bg-center bg-no-repeat bg-cover ">
                <section className="backdrop-blur-[8px] dark:backdrop-brightness-50 backdrop-brightness-80 dark:backdrop-grayscale-50 w-[1525px] " >
                    <section className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] h-auto lg:h-full w-full">
                        <article className="flex flex-col">
                            <section className="w-full h-[100px] lg:h-[147px] flex justify-center items-center text-primary-text max-xl:bg-primary xl:rtl:bg-[linear-gradient(40deg,transparent_0%_20%,var(--color-primary)_20.3%_80%,transparent_80.3%_100%),linear-gradient(300deg,var(--color-primary)_0%_40%,transparent_40.5%_100%)] xl:ltr:bg-[linear-gradient(90deg,var(--color-primary)_0%_40%,transparent_40.5%_100%),linear-gradient(139deg,transparent_0%_20%,var(--color-primary)_20.5%_80%,transparent_80.3%_100%)]  " >
                                <h1 className="tracking-[5px] lg:rtl:mr-[-15%] lg:ltr:ml-[-15%] text-[30px] lg:text-[45px] xl:text-[50px] 2xl:text-[60px] max-xs:text-center">{title}</h1>
                            </section>
                            {side1}
                        </article>
                        <div className="border-r border-primary mt-50 mb-20 max-lg:hidden"/>
                        <article className="flex justify-center">
                            {side2}
                        </article>
                    </section>
                </section>
            </section>
        </article>
    )
}

export default FormCard;