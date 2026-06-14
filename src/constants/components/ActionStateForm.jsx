import React, { useActionState } from 'react'
import { BASE_URL } from '..';
import { useFormStatus } from 'react-dom';
import SubmitButton from './SubmitButton';



function ActionStateForm() {
    const [state , submitAction , isPending] = useActionState(createPost, null);
    console.log(state);
    // const res = useFormStatus();
    // console.log(res);

    async function createPost (previousState , formData) {
        console.log(previousState);
        
    const form = Object.fromEntries( formData.entries());
    
    try {
        const res = await fetch(`${BASE_URL}/postss` , {
            method: "POST",
            headers: {
                'Content-Type' : 'application/json',
            },
            body : JSON.stringify(form),

        });
        if (!res.ok) {
            throw new Error(`request failed: ${res.status}`);
        }

        const json = await res.json();
        console.log(json);
        return {data: json , error: null};
    }

    catch(error) {
        return {...previousState , error : error.message};
    }

}

  return (
    <form action={submitAction}>
        <input 
            name='title'
            type='text'
            placeholder='Title: '
        />
        <input
            name='body'
            type='text'
            placeholder='Body'
        />

        {/* <button type='submit' disabled = {isPending}>
            Submit
        </button> */}
        <SubmitButton/>
        {!!state?.error && <pre>{state.error}</pre> }
        {!!state?.data && <pre>{JSON.stringify(state.data)}</pre> }
    </form>
  )
}

export default ActionStateForm