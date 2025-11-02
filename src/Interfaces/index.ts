

export interface IProduct  {
    id?:string|undefined
    title:string
    description:string
    ImageURL:string
    price:string
    colors:string[]
    category: {
        name:string
        imageURL:string
    }
}