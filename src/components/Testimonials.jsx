const Testimonials = () => {
  const testimonials = [
    {
      name: "Satish Patel",
      avatar: "profile-1.jpg",
      role: "Founder & CEO, Huddle",
      quote:
        "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
    },
    {
      name: "Bruce McKenzie",
      avatar: "profile-2.jpg",
      role: "Founder & CEO, Huddle",
      quote:
        "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
    },
    {
      name: "Iva Boyd",
      avatar: "profile-3.jpg",
      role: "Founder & CEO, Huddle",
      quote:
        "Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.",
    },
  ];
  return (
    <div className="bg-Navy-900 p-10 relative h-100">
      <img className="absolute top-1 left-8" src="bg-quotes.png" alt="" />
      <div className="grid grid-cols-3 items-center gap-8 z-10 relative">
        {testimonials.map(({ name, avatar, role, quote }) => (
          <div
            key={name}
            className="bg-Navy-800 p-4 rounded-md shadow-2xl shadow-Navy-950 text-White/80"
          >
            <p>{quote}</p>
            <div className="flex py-3 gap-3">
              <img
                className="w-10 object-cover rounded-full"
                src={avatar}
                alt={`${name} avatar`}
              />
              <div>
                <p className="font-bold text-White text-base">{name}</p>
                <p>{role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
