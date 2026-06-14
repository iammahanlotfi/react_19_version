import React, { useTransition } from 'react'
import { BASE_URL } from '..'

function TransitionComponent() {
    const [isPending , startTransition] = useTransition();


    const getPost = async ()=> {
        const res = await fetch(`${BASE_URL}posts/1`);
        const json = await res.json();
        return json;
    }

    const clickHandler = () => {
        startTransition(async () => {
            const res = await getPost();
            console.log(res);
        });

    }

  return (
    <div>
        <button onClick={clickHandler}>{isPending ? "Loading" : "Fetch"}</button>
    </div>
  )
}

export default TransitionComponent