import { useState } from "react";

function Grouping_Radio() {
  const [selectedOption, setSelectedOption] = useState("");
  const languages = ["JavaScript", "Python", "Java", "C++"];
  return (
    <>
      {languages.map((language) => (
        <label key={language} className="flex items-center space-x-2">
          <input
            className="form-radio h-4 w-4 text-blue-600"
            type="radio"
            name="language"
            value={language}
            checked={selectedOption === language}
            onChange={(e) => setSelectedOption(e.target.value)}
          />
          {language}
        </label>
      ))}
    </>
  );
}

export default Grouping_Radio;
