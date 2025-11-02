import type { IProduct } from "../Interfaces"
import { textSlicer } from "./helpers/textSlicer"
import Image from "./Image"
import Button from "./UI/Button"


interface IProps {
product:IProduct
}

const ProductCard = ({product}:IProps) => {
    const {description,title,ImageURL,price} = product
  return (
    <div className="border border-gray-300 rounded-lg p-2">
        <Image  className ="rounded-md object-cover h-52 w-full" src={ImageURL} alt="car" />
        <h2 className="text-lg py-2 max-">{title}</h2>
        <p className="text-gray-500">{textSlicer(description,50)}</p>
        <div className="flex space-x-2 gap-.5 py-2">
            <span className="w-5 h-5  bg-indigo-600 rounded-full "></span>
            <span className="w-5 h-5  bg-red-600 rounded-full "></span>
            <span className="w-5 h-5 bg-yellow-600 rounded-full "></span>
        </div>
        <div className="flex items-center justify-between">
            <p>{price} </p>
            <img className="rounded-full w-8 h-8 object-cover" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" alt="seller" />
        </div>
        <div className="flex items-center justify-between pt-2 space-x-2">
        <Button className=" bg-indigo-700">Edit</Button>
        <Button className=" bg-red-700">Delete</Button>
        </div>
    </div>
  )
}

export default ProductCard