import WelcomeMessage from "./WelcomeMessage";
import { useContext,useState } from "react";
import { PostList as PostListData} from "../store/postlist-store";
import Post from "./Post";
import Loading from "./Loading";
function Postlist(){
    const {postList,startLoading}=useContext(PostListData);
return (
    <>
    <div className="postbox">
        <center> {startLoading===false&&postList.length===0&&<WelcomeMessage ></WelcomeMessage>}</center>
        {startLoading&&<Loading></Loading>}
        {startLoading===false&&postList.map((post)=><Post post={post} key={post.id+post.title}></Post>)}
    </div>
    </>
)
}

export default Postlist;