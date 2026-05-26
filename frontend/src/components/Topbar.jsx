import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import ChatIcon from "@mui/icons-material/Chat";
import NotificationsIcon from "@mui/icons-material/Notifications";

export default function Topbar() {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0f19]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 items-center justify-between px-6 lg:px-10">
        {/* LEFT */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-purple-500 to-fuchsia-500 shadow-lg shadow-purple-500/20">
            <span className="text-xl font-black text-white">DC</span>
          </div>

          <div>
            <h1 className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-2xl font-extrabold text-transparent">
              DevChat
            </h1>
            <p className="text-xs text-gray-400">
              Connect • Chat • Explore
            </p>
          </div>
        </div>

        {/* CENTER */}
        <div className="hidden w-[40%] lg:flex">
          <div className="group relative w-full">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-all duration-300 group-focus-within:text-cyan-400" />

            <input
              placeholder="Search friend, post or video..."
              className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-cyan-400/40 focus:bg-white/10 focus:shadow-lg focus:shadow-cyan-500/10"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-6">
          {/* LINKS */}
          <div className="hidden items-center gap-5 md:flex">
            <span className="cursor-pointer text-sm font-medium text-gray-300 transition hover:text-cyan-400">
              HomePage
            </span>

            <span className="cursor-pointer text-sm font-medium text-gray-300 transition hover:text-purple-400">
              Timeline
            </span>
          </div>

          {/* ICONS */}
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer rounded-xl bg-white/5 p-3 transition hover:bg-white/10">
              <PersonIcon className="text-gray-300" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500 text-xs font-bold text-black">
                1
              </span>
            </div>

            <div className="relative cursor-pointer rounded-xl bg-white/5 p-3 transition hover:bg-white/10">
              <ChatIcon className="text-gray-300" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-purple-500 text-xs font-bold text-white">
                2
              </span>
            </div>

            <div className="relative cursor-pointer rounded-xl bg-white/5 p-3 transition hover:bg-white/10">
              <NotificationsIcon className="text-gray-300" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-xs font-bold text-white">
                1
              </span>
            </div>
          </div>

          {/* PROFILE */}
          <div className="group relative">
            <img
              src="/assets/person/1.jpeg"
              alt="profile"
              className="h-12 w-12 cursor-pointer rounded-full border-2 border-cyan-400/40 object-cover transition-all duration-300 group-hover:scale-105 group-hover:border-purple-400"
            />

            <div className="absolute bottom-1 right-1 h-3 w-3 rounded-full border-2 border-[#0b0f19] bg-green-400"></div>
          </div>
        </div>
      </div>
    </div>
  );
}