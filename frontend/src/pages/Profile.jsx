import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import Feed from "../components/Feed";
import Rightbar from "../components/Rightbar";

export default function Profile() {
  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      <Topbar />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Profile Right */}
        <div className="flex-1 overflow-hidden">
          {/* TOP SECTION */}
          <div className="relative">
            {/* Background glow */}
            <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
            <div className="absolute right-10 top-20 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

            {/* Cover */}
            <div className="relative h-[420px] overflow-hidden">
              <img
                className="h-[320px] w-full object-cover brightness-75"
                src="/assets/post/3.jpeg"
                alt="cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#070b14]/20 to-[#070b14]" />

              {/* Profile Card */}
              <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center">
                <div className="relative">
                  <img
                    className="h-44 w-44 rounded-full border-[6px] border-[#070b14] object-cover shadow-2xl shadow-cyan-500/20"
                    src="/assets/person/7.jpeg"
                    alt="profile"
                  />

                  {/* online status */}
                  <div className="absolute bottom-4 right-3 h-5 w-5 rounded-full border-4 border-[#070b14] bg-green-400" />
                </div>

                <div className="mt-5 text-center">
                  <h1 className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-4xl font-bold text-transparent">
                    Safak Kocaoglu
                  </h1>

                  <p className="mt-2 text-gray-400">
                    Hello my friends! 👋
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="mx-auto mt-12 flex max-w-[1600px] gap-8 px-6 pb-10">
            {/* Feed */}
            <div className="flex-[2.2] rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <Feed />
            </div>

            {/* Rightbar */}
            <div className="hidden flex-1 rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl xl:block">
              <Rightbar profile />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}