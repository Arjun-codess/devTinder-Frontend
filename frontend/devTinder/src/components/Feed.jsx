import axios from "axios"
import { BASE_URL } from "../utils/constant"
import { useDispatch, useSelector } from "react-redux"
import { addFeed } from "../utils/feedSlice"
import { useEffect } from "react"

const Feed = () => {
  const feed = useSelector((store) => store.feed)
  const dispatch = useDispatch();

  const getFeed = async () => {
    if(feed) return ;
    try {
      const res = await axios.get(BASE_URL + "/user/feed",{
        withCredentials:true,
      })
      
      dispatch(addFeed(res?.data?.data))
    } catch (err) {
      console.log(err || "Something went wrong with f");
    }
  };

  useEffect(() => {
    getFeed()
  },[])
  return (
    <div>Feed</div>
  )
}

export default Feed