const Hero = () => {
  return (
    <div className="text-center w-screen h-dvh relative py-10">
      <div className="relative z-50 *:mx-auto">
        <img className="w-sm mx-auto" src="/illustration-intro.png" alt="" />
        <p className="font-bold text-2xl w-full max-w-md">
          All your files in one secure location, accessible anywhere.
        </p>
        <p className="text-White/80 max-w-md w-full py-3">
          Fylo stores all your most important files in one secure location.
          Access them wherever you need, share and collaborate with friends
          family, and co-workers.
        </p>
        <button
          className="bg-gradient-to-r from-Teal-200 to-Cyan-500 hover:opacity-60 transition-all duration-200 px-10 py-2 rounded-4xl cursor-pointer"
          type="button"
        >
          Get Started
        </button>
      </div>
      <img className="bottom-0 absolute" src="bg-curvy-desktop.svg" alt="" />
    </div>
  );
};

export default Hero;
