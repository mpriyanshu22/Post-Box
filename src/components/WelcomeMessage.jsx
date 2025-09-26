import { useContext, useEffect, useState} from "react";
import { PostList } from "../store/postlist-store";

function WelcomeMessage(){
    const {handlegetallposts}=useContext(PostList);
    // const {postList}=useContext(PostList);
    // const [fetchdata,setfetchdata]=useState(false);
    //  if(fetchdata===false){
    //     fetch('https://dummyjson.com/posts')
    //    .then(res=>res.json())
    //    .then(obj=>getallposts(obj.posts));
    //    setfetchdata(true);
    //  }   
    return (
        <>
        <center className="welcome">
            <h2>Post-Box is empty.</h2>
            <button onClick={()=>handlegetallposts()}>click here to get posts</button>
        </center>
        </>
    )
}

export default WelcomeMessage;