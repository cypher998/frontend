
interface sliderprops{
   type: "url" | "docs" | "notes";
  setType: React.Dispatch<React.SetStateAction<"url" | "docs" | "notes">>;
}
const options: ("url" | "docs" | "notes")[] = ["url", "docs", "notes"];
function Slider({type , setType}:sliderprops) {
  
  return (
    <>
      <div className="flex  rounded-2xl gap-2">
        {options.map((option) => (
            <button
            key={option}
          className={` px-3 py-1 text-xs rounded-3xl outline-1 outline-indigo-400 transition-all font-medium ${type===option ? "bg-indigo-600 cursor-pointer text-white shadow-lg shadow-blue-300":"bg-white-400 text-black cursor-pointer" }`}
            onClick={() => {
              setType(option);
            }}
            
          >
            {option}
          </button>
        ))}
      </div>
    </>
  );
}

export default Slider;
