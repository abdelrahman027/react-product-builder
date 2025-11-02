import { type ReactNode } from "react";



export interface IProps {
    children :ReactNode
    className:string

}

 function Button ({className,children,...rest}: IProps) {
  return (
    <button className={`${className} p-2 rounded-md flex-1 text-white`} {...rest}>{children}</button>
  );
}

export default Button