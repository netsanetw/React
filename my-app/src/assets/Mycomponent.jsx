const Mycomponent = (props)=>{
  const {children,bgcolor,height} = props

  return <div style={{background:bgcolor, height:height + "px"}}>
           <div>This is my component</div>
           <div>{children}</div>
  </div>
}

export default Mycomponent