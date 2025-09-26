import { useContext } from "react";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { PostList } from "../store/postlist-store";
function Post({post}){
const {deletePost}=useContext(PostList);
const tags=String(post.tags).split(' ');
const handledelete=()=>{
    deletePost(post.id);
}
    return (
        <>
   <div className="card post" style={{width: "30rem"}}>
    <div className="title">
    <h3 className="card-title">{post.id}</h3>
    <RiDeleteBin5Fill onClick={()=>handledelete()}/>
    </div>
    <h3 className="card-title">{post.title}</h3>
   <textarea className="card-body" rows={3} defaultValue={post.body}>
   </textarea>
    <h6 className="card-title">{`total ${post.reactions.likes} reacted on this post`}</h6>
   <div className="tags">
     {tags.map((tag)=><span className="badge text-bg-primary" key={tag}>{tag}</span>)}
   </div>
   </div>
        </>
    )
}

export default Post;