import { useState } from "react";

function Multiple_Input() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  }
  function Clear() {
    setFormData({
      name: "",
        email: "",
    });
  }

  return (
    <form className="flex flex-col items-center justify-center h-screen">
      <input name="name" value={formData.name} onChange={handleChange} className="border border-gray-300 rounded-md p-2 mb-2" />
      <input name="email" value={formData.email} onChange={handleChange} className="border border-gray-300 rounded-md p-2 mb-2" />
      <h3 className="text-lg font-bold">
       name: -- {formData.name} <br />email: -- {formData.email}
      </h3>
      <button onClick={Clear} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
        Clear
      </button>

    </form>
  );
}

export default Multiple_Input;
