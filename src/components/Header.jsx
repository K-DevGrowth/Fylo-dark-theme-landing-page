const Header = () => {
  return (
    <div className="flex justify-between items-center p-8">
      <img className="w-24 object-cover" src="logo.svg" alt="logo" />
      <nav className="inline-flex gap-x-4 text-white/80 *:hover:text-White *:hover:outline-none *:hover:underline">
        {["Features", "Team", "Sign In"].map((nav) => (
          <a href={`#${nav.toLowerCase()}`} key={nav}>
            {nav}
          </a>
        ))}
      </nav>
    </div>
  );
};

export default Header;
