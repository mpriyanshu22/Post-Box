import { createContext, useReducer,useState,useEffect } from "react";

export const PostList=createContext(
   { 
        postList:[],
        deletePost:()=>{},
        addPost:()=>{},
        getallposts:()=>{},
        handlegetallposts:()=>{},
        startLoading: false,
        setStartLoading: () => {},
        colourbutton:'home',
        setcolourbutton:()=>{},
        handlecolourhome:()=>{},
        handlecolourform:()=>{},
    }
)

const reducerfxn=(currpostlist,action)=>{
   let newpostlist=currpostlist;
   if(action.type=='delete_post'){
    newpostlist=currpostlist.filter((post)=>post.id!==action.payload.id);
   }
   else if(action.type=="add_post"){
    const newobj=action.payload;
    newpostlist=[newobj,...currpostlist];
   }
   else if (action.type === "get_all_posts") {
  const incomingPosts = action.payload.posts;

  // filter out posts that are already in currpostlist
  const existingIds = new Set(currpostlist.map(p => p.id));
  const newOnes = incomingPosts.filter(p => !existingIds.has(p.id));

  newpostlist = [...currpostlist, ...newOnes];
}
   return newpostlist;
}

const PostListProvider=({children})=>{
  const [postList,dispatchpostlist]=useReducer(reducerfxn,[]);
   const addPost=(post)=>{
      dispatchpostlist({
        type:"add_post",
        payload:post,
      })
    }
    const deletePost=(id)=>{
       dispatchpostlist({
        type:"delete_post",
        payload:{
            id,
        }
       })
    }
    const getallposts=(posts)=>{
         dispatchpostlist(
            {
                type:"get_all_posts",
                payload:{
                    posts,
                }
            }
         )
    }
    const [fetching,setfetching]=useState(false);
    const [startLoading,setStartLoading]=useState(false);
     const handlegetallposts=()=>{
        //console.log("clicked");
         setfetching(true);
     }
      
     useEffect(()=>{
          if(fetching){
        setStartLoading(true);
         fetch('https://dummyjson.com/posts')
       .then(res=>res.json())
       .then((obj)=>{
        getallposts(obj.posts);
         setStartLoading(false);
         setfetching(false);
    });
       }  
     },[fetching])   

 const [colourbutton,setcolourbutton]=useState('home');
   const handlecolourhome=()=>{
    setcolourbutton('home');
   }
    const handlecolourform=()=>{
    setcolourbutton('form');
   }

return (
    <>
    <PostList.Provider value={{
        postList,
        deletePost,
        addPost,
        getallposts,
        handlegetallposts,
        startLoading,
        setStartLoading,
        colourbutton,
        setcolourbutton,
        handlecolourform,
        handlecolourhome,
    }}>
     {children}
    </PostList.Provider>
    </>
)

}

export default PostListProvider;