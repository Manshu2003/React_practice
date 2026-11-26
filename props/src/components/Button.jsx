const Button = ({ children, func }) => {
  return <button onClick={func}>{children}</button>;
};

export default Button;
