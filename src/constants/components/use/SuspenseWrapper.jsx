import { Suspense } from "react";
import { BASE_URL } from "../.."
import FetchPostList from "./FetchPostList";

const fetchPost = async () => {
    const res = await fetch (BASE_URL + "/posts");
    return res.json();

}
function SuspenseWrapper() {
    const posts = fetchPost();
  return (
    <div>
        <Suspense fallback = {<p>Loading...</p>}>
            <FetchPostList fetchedPosts = {posts}/>
        </Suspense>
    </div>
  )
}

export default SuspenseWrapper