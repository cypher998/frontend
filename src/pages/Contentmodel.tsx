import Cross from "../assets/icons/Cross";
import { Button } from "../components/Buttons";
import Slider from "../components/Slider";
import { useState, type Dispatch, type SetStateAction } from "react";
import Editor from "react-simple-wysiwyg";
import useDataStore from "../components/useDataStore";

import axios from "axios";
//ts@ignore
function Contentmodel({
  setOpenModule,
  Open,
}: {
  setOpenModule: Dispatch<SetStateAction<boolean>>;
  Open: boolean;
}) {
   const addCard = useDataStore((state) => state.addCard);
 async function Posting() {
    try {
     const response = await axios.post(
      "http://localhost:3000/api/v1/content", // ✅ full backend URL
        {
          link: Link,
          type: type,
          title: Title,
          text:Content
        },
        {
          headers: {
            authorization: `Bearer ${localStorage.getItem('token')}`, // ✅ attach token
            "Content-Type": "application/json",
          },
      }
    );
     const createdContent = response.data.message;
    // console.log(createdContent._id)
      const newCard = {
      _id:createdContent._id,
      title: createdContent.title,
      type: createdContent.type,
      content: createdContent.text,
      url: Link,
      date: new Date(),
    };
    console.log(newCard);
    
    addCard(newCard);
    } catch (err: any) {
      if (err.response) {
        console.log(err.response); // ✅ Works for backend error messages
        // Show in UI
      } else {
        console.error("Unexpected error", err);
      }
    }
  

  }
 
  const [type, setType] = useState<"url" | "docs" | "notes">("url");
  const [Title, setTitle] = useState("");
  const [Link, setLink] = useState("");
  const [Content, setContent] = useState("");

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    Posting();
    setOpenModule(!Open);
    console.log(Content)
    setTitle(""), setLink(""), setContent("");
  };
  return (
    <>
      {Open && (
        <div className="fixed inset-0    bg-[rgba(0,0,0,0.2)] backdrop-blur-sm   flex justify-center items-center">
          <div className="   bg-white shadow-lg shadow-black px-8 py-6 rounded-md  max-w-md gap-8  r max-h-xl z-2">
            <div className="flex justify-between ">
              <Slider type={type} setType={setType} />
              <Cross
                className="cursor-pointer rounded-3xl p-1  w-7 h-7 bg-blue-200 text-indigo-700 hover:text-indigo-100 transition-colors duration-200"
                onClick={() => setOpenModule(false)}
              />
            </div>
            <div className="flex flex-col gap-8 mt-6 justify-center items-center">
              <input
                type="text"
                value={Title}
                className="px-2 py-1.5 outline-none rounded min-w-[400px] bg-indigo-200"
                placeholder="Title"
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
              />
              {type === "notes" || type === "docs" ? (
                <div className="w-90 ">
                  <Editor
                    value={(Content).toString()}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>
              ) : (
                <input
                  type="text"
                  className="px-2 py-1.5 text-black w-[400px]  font-normal outline-none rounded bg-indigo-200"
                  placeholder="Link"
                  value={Link}
                  onChange={(e) => {
                    setLink(e.target.value);
                  }}
                />
              )}
            </div>
            <div className="flex justify-center items-center mt-3">
              <Button
                onClick={(e: React.FormEvent<HTMLFormElement>) => {
                  submitHandler(e);
                }}
                variant="primary"
                text="Submit "
                size="md"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Contentmodel;
