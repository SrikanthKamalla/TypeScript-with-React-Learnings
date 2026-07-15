type GreetObjProps={
    name:{
        firstName:string,
        lastName:string
    }
}

const GreetObj=(props:GreetObjProps)=>{
    return<p>Hi {props.name.firstName} {props.name.lastName}</p>
    
}

export default GreetObj;