import React, { useActionState, useEffect, useOptimistic, useState , startTransition } from 'react'
import { BASE_URL } from '..'

function OptimisticForm() {

    const [data , setData] = useState([]);
    // data = optimisticData مقدار اولیه
    const [optimisticData, setOptimisticData] = useOptimistic(data, (currentData , optimisticValue) => {
        return [ {...optimisticData , isPending: true} , ...currentData ]
    } );


    useEffect(() => {
        fetch(`${BASE_URL}/posts`).then((res) => res.json()).then((json) => setData(json));


    } , []);

    // لزوما قرار نیست useActionState باشه ری اکت اکشن رو میشناسه
    
    const submitAction = async (formData) => {
        const form = Object.fromEntries(formData.entries());
        console.log(form);
        setOptimisticData(form);
        
        try {
            const response = await fetch(`${BASE_URL}/posts`, {
                method : "POST",
                headers: {'Content-Type' : 'application/json'},
                body: JSON.stringify(form),
            });
        
            if (!response.ok) {
                throw new Error(`request failed: ${response.status}`);
            };

            const data = await response.json();
            startTransition(() => {
                setData(previousData => [data , ...previousData]);
            });

        }

        catch(error) {
            console.log(error.message);
        }
    }

  return (
    
    <>
    <form action={submitAction}>
        <input name='title' placeholder='Title' type='text'/>
        <input name='body' placeholder='Body' type='body'/>
        <button type='submit'>submit</button>
    </form>
    <div>
        {optimisticData?.map((post , index) => (
            <div key={index}>
            <span>{post.title}</span>
            {post?.isPending && (
            <span>
                Loading...
            </span>
            )}
            </div>
        ))}
    </div>
    </>
  )
}

export default OptimisticForm