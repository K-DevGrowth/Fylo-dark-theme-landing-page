import Button from "./Button";

const Hero = () => {
  return (
    <div className="text-center w-screen h-dvh relative py-10">
      <div className="relative z-50 *:mx-auto">
        <img className="w-sm mx-auto" src="/illustration-intro.png" alt="" />
        <h1 className="font-bold text-3xl w-full max-w-xl">
          All your files in one secure location, accessible anywhere.
        </h1>
        <p className="text-White/80 max-w-md w-full py-3">
          Fylo stores all your most important files in one secure location.
          Access them wherever you need, share and collaborate with friends
          family, and co-workers.
        </p>
        <Button px="px-10" text="Get Started" />
      </div>
      <img className="bottom-0 absolute" src="bg-curvy-desktop.svg" alt="" />
    </div>
  );
};

export default Hero;
