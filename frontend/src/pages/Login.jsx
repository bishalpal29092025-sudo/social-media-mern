export default function Login() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070b14] text-white">
      {/* Background Glow */}
      <div className="absolute left-[-100px] top-[-100px] h-[300px] w-[300px] rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="absolute bottom-[-120px] right-[-120px] h-[350px] w-[350px] rounded-full bg-purple-500/20 blur-[120px]" />

      {/* tiny glow */}
      <div className="absolute left-1/2 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[100px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-between px-6 lg:px-16">
        {/* LEFT SIDE */}
        <div className="hidden max-w-xl lg:block">
          <h1 className="mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-7xl font-extrabold tracking-tight text-transparent">
            Lamasocial
          </h1>

          <p className="max-w-lg text-2xl leading-relaxed text-gray-300">
            Connect with friends and the world around you in a
            beautifully designed social platform.
          </p>

          <div className="mt-10 flex gap-5">
            <div className="rounded-[24px] border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
              <p className="text-sm text-gray-400">
                Community
              </p>

              <h4 className="text-2xl font-bold text-cyan-400">
                100K+
              </h4>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
              <p className="text-sm text-gray-400">
                Active Users
              </p>

              <h4 className="text-2xl font-bold text-purple-400">
                24/7
              </h4>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full max-w-md">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl">
            <h2 className="mb-2 text-3xl font-bold">
              Welcome Back 👋
            </h2>

            <p className="mb-8 text-gray-400">
              Sign in to continue to your account
            </p>

            <div className="space-y-5">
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

              <button className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 py-4 text-lg font-semibold transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/30 active:scale-[0.99]">
                Log In
              </button>

              <button className="w-full text-sm text-gray-400 transition hover:text-cyan-400">
                Forgot Password?
              </button>

              <div className="relative py-3 text-center">
                <div className="absolute left-0 top-1/2 h-[1px] w-full bg-white/10" />

                <span className="relative bg-[#070b14] px-4 text-sm text-gray-500">
                  OR
                </span>
              </div>

              <button className="w-full rounded-2xl border border-purple-500/30 bg-purple-500/10 py-4 font-semibold text-purple-300 transition duration-300 hover:border-purple-400/40 hover:bg-purple-500/20">
                Create a New Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}