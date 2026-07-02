import React, { useState } from 'react'
import axios from "axios"

function InputForm() {

    const [file, setFile] = useState(null);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const handleChange = (e)=> {
        const selectedFile = e.target.files[0];
        if(selectedFile){
            setFile(selectedFile)
        }
    }
    const handleSubmit = async()=> {
        if(!file){
            return window.alert("audio file required!")
        }
    
        try{
            setLoading(true);
            const formData = new FormData;
            formData.append("audio", file);
            const response = await axios.post("http://127.0.0.1:5000/audio-transcript", formData);
            if (response.status===200){
                console.log("response", response.data);
                setText(response.data.transcript);
            }
        }
        catch(err)
        {
            console.log("error",err.message)
        }
        finally{
            setLoading(false)
        }
    }
  return (
    <div className='w-full h-screen flex flex-col items-center justify-center'>
        <h1 className='my-5 text-xl font-bold'>Audio Transcriptor</h1>

        <div className='w-96 border border-neutral-700 space-y-7 h-auto p-4 rounded-xl'>
            <input type="file"
            onChange={handleChange}
            accept='audio/*'
             name="" id="" />

             {file && 
             <p>selected file: {file.name}</p>}

             <button
             onClick={handleSubmit}
              className=' text-sm rounded-lg px-4 py-2 text-black border border-neutral-700'>submit</button>

              {loading && <p>Audio processing...</p>}

              {text &&<div>
                <h3 className='font-semibold'>Response:</h3>
                <p className='italic'>{text}</p>
              </div>}

        </div>

    </div>
  )
}

export default InputForm