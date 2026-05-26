export default function Register() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070b14] text-white">
      {/* Background Glow */}
      <div className="absolute left-[-100px] top-[-100px] h-[300px] w-[300px] rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="absolute bottom-[-120px] right-[-120px] h-[350px] w-[350px] rounded-full bg-purple-500/20 blur-[120px]" />

      <div className="absolute left-1/2 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[100px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-between px-6 lg:px-16">
        {/* LEFT SIDE */}
        <div className="hidden max-w-xl lg:block">
          <h1 className="mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-7xl font-extrabold tracking-tight text-transparent">
            Lamasocial
          </h1>

          <p className="max-w-lg text-2xl leading-relaxed text-gray-300">
            Join the community and connect with people around the world in a
            beautiful social experience.
          </p>

          <div className="mt-10 flex gap-5">
            <div className="rounded-[24px] border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
              <p className="text-sm text-gray-400">
                New Creators
              </p>

              <h4 className="text-2xl font-bold text-cyan-400">
                50K+
              </h4>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
              <p className="text-sm text-gray-400">
                Community Growth
              </p>

              <h4 className="text-2xl font-bold text-purple-400">
                Fast 🚀
              </h4>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full max-w-md">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl">
            <h2 className="mb-2 text-3xl font-bold">
              Create Account ✨
            </h2>

            <p className="mb-8 text-gray-400">
              Join Lamasocial and start connecting today
            </p>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Username"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-cyan-400/50 focus:bg-white/10 focus:shadow-lg focus:shadow-cyan-500/10"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-cyan-400/50 focus:bg-white/10 focus:shadow-lg focus:shadow-cyan-500/10"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-purple-400/50 focus:bg-white/10 focus:shadow-lg focus:shadow-purple-500/10"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-pink-400/50 focus:bg-white/10 focus:shadow-lg focus:shadow-pink-500/10"
              />

              <button className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 py-4 text-lg font-semibold transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/30 active:scale-[0.99]">
                Sign Up
              </button>

              <div className="relative py-2 text-center">
                <div className="absolute left-0 top-1/2 h-[1px] w-full bg-white/10" />

                <span className="relative bg-[#070b14] px-4 text-sm text-gray-500">
                  Already have an account?
                </span>
              </div>

              <button className="w-full rounded-2xl border border-cyan-500/30 bg-cyan-500/10 py-4 font-semibold text-cyan-300 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-500/20">
                Log into Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}