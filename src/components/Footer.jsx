import { navigations } from "../constants";

const Footer = () => {
  return (
    <div className="bg-Navy-950 p-8">
      <img src="logo.svg" alt="" />
      <div className="grid grid-cols-5 items-start gap-8">
        <div className="flex">
          <img className="block w-8 h-8 object-cover" src="icon-location.svg" alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
            velit eos maxime sed, ut est deleniti veniam atque vitae molestiae
            repellendus at odit unde, quas impedit quia ad perspiciatis maiores.
          </p>
        </div>

        <div>
          <img src="icon-phone.svg" alt="" />
          <img src="icon-email.svg" alt="" />
        </div>

        <div className="grid">
          {navigations.slice(0, 4).map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="grid">
          {navigations.slice(4, navigations.length).map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="grid grid-cols-3">
          <img src="icon-email.svg" alt="" />
          <img src="icon-email.svg" alt="" />
          <img src="icon-email.svg" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
