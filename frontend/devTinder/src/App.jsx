import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Provider} from "react-redux"
import Body from "./components/Body";
import Login from "./components/Login";
import Profile from "./components/Profile";
import appStore from "./utils/appStore";
import Feed from "./components/Feed";
import Connections from "./components/Connections";
import Requests from "./components/Requests";
import Search from "./components/Search";
import DeveloperProfile from "./components/DeveloperProfile";

function App() {

  return (
    <>
    <Provider store={appStore}>
    <BrowserRouter basename="/">
      <Routes>
          <Route path="/" element ={<Body/>}>
            <Route path="/" element ={<Feed/>}/>
            <Route path="/login" element ={<Login/>}/>
            <Route path="/profile" element ={<Profile/>}/>
            <Route path="/connections" element ={<Connections/>}/>
            <Route path="/requests" element ={<Requests/>}/>
            <Route path="/profile/:userId" element={<DeveloperProfile />}/>
            <Route path="/search" element={<Search />} />
          </Route>
      </Routes>
    </BrowserRouter>
    </Provider>
    </>
  );
};

export default App

