import Button from "./Button";

const CTA = () => {
  return (
    <div className="shadow-lg bg-Navy-800 p-8 text-center rounded-md w-full max-w-2xl mx-auto">
      <h2 className="font-bold text-2xl ">Get early access today</h2>
      <p className="">
        It only takes a minute to sign up and our free starter tier is extremely
        generous. If you have any questions, our support team would be happy to
        help you.
      </p>
      <div className="flex justify-center items-center gap-3 p-3">
        <input
          type="text"
          placeholder="example@email.com"
          className="rounded-2xl py-2 px-4 bg-White w-full focus:outline-none 
          focus:ring-2 focus:ring-Navy-800 text-Navy-950 placeholder:text-Navy-800/80"
        />
        <Button px="w-full max-w-40" text="Get Started For Free" />
      </div>
    </div>
  );
};

export default CTA;
