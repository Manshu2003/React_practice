import { useState } from "react";

function Dropdown() {
  const [selectedOption, setSelectedOption] = useState("");
  const countries = ["India", "USA", "UK", "Canada"];
  return (
    <div>
      <select
        value={selectedOption}
        onChange={(e) => setSelectedOption(e.target.value)}
      >
        <option value="            ">--- Select Country ---</option>
        {countries.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Dropdown;
