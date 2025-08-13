import { useEffect } from "react"
import { useRef } from "react"
export default function Messageform()
{
    const nameRef=useRef(null)
    const emailRef=useRef(null)
    const messageRef=useRef(null)
 useEffect(()=>{
                 nameRef.current.focus()
        },[])

    let handleChange=(e)=>
    {
        console.log(e.target.value);
    }
    let handleSubmit=(e)=>
    {
        e.preventDefault()
        console.log(" Name Submitted:",nameRef.current.value);
        console.log(" Email Submitted:",emailRef.current.value);
         console.log(" Message Submitted:",messageRef.current.value);
         nameRef.current.value=""
         emailRef.current.value=""
         messageRef.current.value=""
    }
    return(
        <>
        <h1>CONTACT US</h1>
        <form onSubmit={handleSubmit}>
            <label>Name </label>
            <input type= "text" ref={nameRef}></input><br></br>
             <label>Email </label>
            <input type="text" ref={emailRef}></input><br></br>
             <label>Message </label>
            <input type="text" ref={messageRef}></input><br></br>
            <input type='submit'></input>
        </form>
        </>
    )
}

