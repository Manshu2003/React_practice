import { useState } from "react";
function Header(props) {
  const [headerData, setHeaderData] = useState(
    " header data successfully passed to header component",
  );

  function changeData() {
    props.func(headerData);
  }

  return (
    <div onClick={changeData} className="bg-red-500 text-white p-4">
      Header
    </div>
  );
}

export default Header;
