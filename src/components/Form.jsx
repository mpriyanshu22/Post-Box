import { useContext, useRef,useEffect, useState } from "react";
import { PostList } from "../store/postlist-store";
import { useNavigate } from "react-router-dom";
function Form(){
  const {addPost,handlegetallposts,handlecolourhome}=useContext(PostList);
  const navigate=useNavigate();
   const useridelement=useRef("");
   const titleelement=useRef("");
   const bodyelement=useRef("");
   const reactionelement=useRef("");
   const hashtagelement=useRef("");

const handlenewform=(event)=>{
   event.preventDefault();
  const userid=useridelement.current.value;
  const title=titleelement.current.value;
  const body=bodyelement.current.value;
  const reactions=reactionelement.current.value;
  const hashtag=hashtagelement.current.value;
  fetch('https://dummyjson.com/posts/add',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
            userId:userid,
            title:title,
            body:body,
            reactions:{
              likes:Number(reactions),
            },
            tags:[hashtag],
    })
  })
  .then(res=>res.json())
  .then(resobj=>{
    resobj.id=Math.floor(Math.random()*10000)-resobj.id;
    addPost(resobj);
    navigate('/');
    handlegetallposts();
    handlecolourhome();
  });

  // addPost(userid,title,body,reactions,hashtag);
  useridelement.current.value="";
  titleelement.current.value="";
  bodyelement.current.value="";
  reactionelement.current.value="";
  hashtagelement.current.value="";
  
}

    return (
        <>
        <form className="form" onSubmit={handlenewform}>
  <div className="mb-3">
    <label htmlFor="userid" className="form-label">User Id</label>
    <input type="text" className="form-control" id="userid" ref={useridelement} />
  </div>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">Title</label>
    <input type="text" className="form-control" id="title" ref={titleelement} />
  </div>
  <div>
    <label htmlFor="Body" className="form-label">Body</label>
    <textarea rows={3} cols={200} ref={bodyelement}></textarea>
  </div>
   <div className="mb-3">
    <label htmlFor="reaction" className="form-label">Reactions</label>
    <input type="text" className="form-control" id="reaction" ref={reactionelement} />
  </div>
   <div className="mb-3">
    <label htmlFor="hashtag" className="form-label">tags</label>
    <input type="text" className="form-control" id="hashtag" ref={hashtagelement} />
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
        </>
    )
}

export default Form;