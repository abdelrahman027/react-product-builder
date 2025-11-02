

export interface IProps {
    src :string
    alt : string
    className:string
}

 function Image (props: IProps) {
  return (
    <img src={props.src} alt={props.alt} className={props.className}/>
  );
}

export default Image