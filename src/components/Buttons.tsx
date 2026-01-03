export interface Buttonprops {
  variant: "primary" | "secondary";
  size: "sm" | "md" | "lg";
  text: string;
  startIcon?: any;
  endIcon?: any;
  onClick: () => void;
}
const variantSytles = {
  primary:
"bg-[#5046e4] text-lg  font-base text-white flex justify-center item-center  gap-1 outline-none   hover:text-[#5046e4] hover:bg-[#5046e4]/30 ",
  secondary:
    "bg-[#e0e7ff] rounded-lg text-[#5046e4] flex text-lg justify-center item-center hover:bg-[#5046e4] hover:text-white hover:scale-90 ",
};

const sizeVariants = {
  sm: "py-1 px-2",
  md: "py-2 px-4",
  lg: "py-4 px-6",
};
const Defaultstyles = "cursor-pointer flex rounded-lg transition  duration-100 ease-in-out font-light hover:scale-90 "

export const Button = (props: Buttonprops) => {
  return (
    <button
    onClick={props.onClick}
    className={`${variantSytles[props.variant]} ${
        sizeVariants[props.size]
      } ${Defaultstyles}`}
    >
      <div className="flex items-center ">
        <div>
            {props.startIcon}
        </div>
            <div className="pl-2 pr-2">{props.text}</div> 
           <div>{props.endIcon}
      </div></div> 
    </button>
  );
};
