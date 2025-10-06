import { features } from "../constants";

const Feature = () => {
  return (
    <div className="relative w-screen h-vh bg-Navy-900 py-10">
      <div className="mx-auto w-full py-10 max-w-5xl grid grid-cols-2 gap-10 text-center">
        {features.map((feature) => (
          <div key={feature.label} className="">
            <img
              className="mx-auto"
              src={feature.image}
              alt={`${feature.label.split(" ")[0]} icon`}
            />
            <p className="font-bold text-base py-2">{feature.label}</p>
            <p className="text-White/80 max-w-sm mx-auto">{feature.des}</p>
          </div>
        ))}
      </div>
      <div className="py-10 grid grid-cols-2 items-center max-w-6xl mx-auto">
        <img
          className="max-w-lg w-full"
          src="illustration-stay-productive.png"
          alt=""
        />
        <div>
          <h2 className="text-2xl font-bold max-w-60">
            Stay productive, wherever you are
          </h2>
          <div className="text-White/80 py-2 *:first-of-type:pb-2 max-w-lg">
            <p>
              Never let location be an issue when accessing your files. Fylo has
              you covered for all of your file storage needs.
            </p>
            <p>
              Securely share files and folders with friends, family and
              colleagues for live collaboration. No email attachments required.
            </p>
          </div>
          <button
            type="button"
            className="text-Teal-200 group hover:text-White/80 cursor-pointer transition-all duration-200 underline underline-offset-4 inline-flex gap-x-1"
          >
            <span>See how Fylo works</span>
            <img className="group-hover:brightness-300 duration-200 transition-all" src="icon-arrow.svg" alt="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feature;
