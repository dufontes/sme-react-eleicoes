export const PageTitle = ({title, subtitle, info}: {title:string, subtitle:string, info:string}) => {
    return <>
    <h2 className="mb-4 text-2xl md:text-3xl tracking-tight font-extrabold text-center">{title}</h2>
                        <p className="mb-8 font-light text-center sm:text-xl">{subtitle} <small>{info}</small></p>
                        </>
}