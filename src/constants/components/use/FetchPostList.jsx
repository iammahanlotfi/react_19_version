import React, { use } from 'react'
import { DataContext } from '../../../context/DataProvider';
// وقت حواستون باشه که پرامیس ها از بالا به پایین و چیلدرن برن و توی چیلدرن استفاده بشن برای بحث ساسپنس رپر
function FetchPostList({fetchedPosts}) {
    const posts = use(fetchedPosts);
    // console.log(posts);
    const data = use(DataContext);
    console.log(data);
    

  return (
    <div>
        {posts.map((post) => (
            <p>{posts.title}</p>
        ) )}
    </div>
  )
}

export default FetchPostList