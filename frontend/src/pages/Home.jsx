import Feed from "../components/Feed";
import Rightbar from "../components/Rightbar";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const Home = () => {
  return (
    <div>
      <Topbar />
      <div className="flex width-full">
        <Sidebar/>
        <Feed/>
        <Rightbar/>
      </div>
    </div>
  );
};

export default Home;
