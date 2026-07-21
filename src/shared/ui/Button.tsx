import {ButtonHTMLAttributes} from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement>
export const Button = ({ className= '' , ...props} : Props) => {
    return(
        <button
            className={`px-4 py-2 rounded-lg bg-black text-white ${className}`}
            {...props}
        />
    )
}