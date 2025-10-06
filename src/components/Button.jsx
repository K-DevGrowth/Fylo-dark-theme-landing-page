const Button = ({ text, px }) => {
  const buttonClick = () => (
    <button
      type="button"
      className={`bg-gradient-to-r transition-colors
       from-Teal-200 to-Cyan-500 hover:opacity-80
        ${px} py-2 rounded-4xl cursor-pointer`}
    >
      {text}
    </button>
  );
  return buttonClick();
};

export default Button;
