import { useState } from "react";

const teachers = [
  "Archana Shinde","Rohit Patil","Sneha Joshi","Amit Kulkarni","Priya Deshmukh",
  "Rahul Sharma","Anita Verma","Vikas Singh","Neha Gupta","Kiran Pawar",
  "Suresh Yadav","Pooja Mehta","Rakesh Kumar","Meena Iyer","Anil Desai",
  "Sunita Reddy","Vijay Thakur","Deepak Chauhan","Nisha Kapoor","Raj Malhotra",
  "Kavita Shah","Ajay Jain","Preeti Saxena","Manoj Tiwari","Swati Patil",
  "Harish Nair","Komal Gupta","Arjun Verma","Ritu Singh","Sanjay Kulkarni",
  "Divya Sharma","Mahesh Patil","Asha Desai","Rohan Mehta","Seema Joshi",
  "Prakash Yadav","Neelam Sharma","Gaurav Singh","Rekha Iyer","Nitin Gupta",
  "Alok Verma","Shalini Kapoor","Ramesh Chauhan","Pankaj Sharma","Geeta Nair",
  "Tarun Jain","Mehul Shah","Varsha Patil","Ravi Kumar","Ankita Singh"
];

export default function ClassForm({ onClose, onSave }: any) {
  const [formData, setFormData] = useState({
    std: "",
    division: "",
    boys: "",
    girls: "",
    teacher: "",
    room: "",
  });

  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const filteredTeachers = teachers.filter((t) =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const finalData = {
      ...formData,
      teacher: formData.teacher || search,
    };

    onSave(finalData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-[400px]">
        <h2 className="text-xl font-bold mb-4">Create Class</h2>

        <form onSubmit={handleSubmit} className="space-y-3">

          Standard
          <input
            type="number"
            name="std"
            value={formData.std}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          Division
          <select
            name="division"
            value={formData.division}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">Select Division</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>

          Class Room No
          <input
            type="text"
            name="room"
            value={formData.room}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          {/* Teacher */}
          Class Teacher
          <div className="relative">
            <input
              type="text"
              placeholder="Search teacher"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowDropdown(true);
              }}
              className="w-full border p-2 rounded"
            />

            {showDropdown && (
              <div className="absolute w-full bg-white border rounded mt-1 max-h-40 overflow-y-auto z-10">

                {/* typed name */}
                {search && (
                  <div
                    onClick={() => {
                      setFormData({ ...formData, teacher: search });
                      setShowDropdown(false);
                    }}
                    className="p-2 bg-blue-50 hover:bg-blue-100 cursor-pointer"
                  >
                    {search}
                  </div>
                )}

                {/* suggestions */}
                {filteredTeachers.map((t, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setFormData({ ...formData, teacher: t });
                      setSearch(t);
                      setShowDropdown(false);
                    }}
                    className="p-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {t}
                  </div>
                ))}
              </div>
            )}
          </div>

          Number of Boys
          <input
            type="number"
            name="boys"
            value={formData.boys}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            min="0"
            required
          />

          Number of Girls
          <input
            type="number"
            name="girls"
            value={formData.girls}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            min="0"
            required
          />

          <div className="text-sm font-medium">
            Total Students:{" "}
            {Number(formData.boys || 0) + Number(formData.girls || 0)}
          </div>

          <div className="flex justify-between mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}