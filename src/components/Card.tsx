import { Plusicon } from "../assets/icons/Plus";
import Bin from "../assets/icons/Bin";
import Goto from "../assets/icons/Goto";
import File from "../assets/icons/File";
import Expand from "../assets/icons/Expand";
import parse from "html-react-parser";
import {
  InstagramEmbed,
  YouTubeEmbed,
  PinterestEmbed,
  LinkedInEmbed,
  FacebookEmbed,
  XEmbed,
} from "react-social-media-embed";
import useDataStore from "./useDataStore";
import api from "../axios/instance";

interface Cardprops {
  _id:string
  key:number
  title: string;
  type: "url" | "docs" | "notes";
  content?: string;
  url?: string;
  date: Date;
}


function Card(props: Cardprops) {
  const DelfromBackend=async ()=>{

const response = await api.delete("/api/v1/contents", {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
  data:{
    contentId: props._id,
  }, 
});
console.log(props._id)
  }
 const removecard=useDataStore((state=>state.removeCard))
  const getFavicon = (url: string) => {
    const hostname = new URL(url).hostname;

    return `https://www.google.com/s2/favicons?domain_url=${hostname}&sz=32`;
  };

  const isValidSocialUrl = (url: string) => {
    const socialPatterns = {
      youtube: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)/,
      twitter: /^(https?:\/\/)?(twitter\.com|x\.com)/,
      instagram: /^(https?:\/\/)?(www\.)?instagram\.com/,
      facebook: /^(https?:\/\/)?(www\.)?facebook\.com/,
      linkedin: /^(https?:\/\/)?(www\.)?linkedin\.com/,
      pinterest: /^(https?:\/\/)?(www\.)?pinterest\.com/,

    };
    for (const [platform, pattern] of Object.entries(socialPatterns)) {
      if (url.match(pattern)) {
        console.log(platform);
        return platform;
      }
  
    }
    return null;
  };

  const render = () => {
    if (props.type === "notes" ||props.type==="docs") {
      return (
        <div className="p-2 prose">
          <p className="text-gray-700  text-justify  pointer-events-none whitespace-pre-wrap line-clamp-6 block">
          {props.content && parse(props.content)}
   
          </p>
        </div>
      );
    } else if (props.type == "url" && props.url) {
      const socialPlatform = isValidSocialUrl(props.url);
      if (socialPlatform) {
        const embedDiv = {
          // padding : '-10px',
          overflow: "hidden",
          pointerEvents: "none" as const,
          width: "100%",
        };

        const embedProps = {
          url: props.url,
          width: "100%",
          height: "auto",
        };

        switch (socialPlatform) {
          case "youtube":
            return (
              <div style={{ ...embedDiv, borderRadius: "15px" }}>
                <YouTubeEmbed {...embedProps} />
              </div>
            );
          case "twitter":
            return (
              <div style={{ ...embedDiv, borderRadius: "15px" }}>
                <XEmbed {...embedProps} />
              </div>
            );
          case "instagram":
            return (
              <div
                style={{
                  ...embedDiv,
                }}
              >
                <InstagramEmbed {...embedProps} />
              </div>
            );
          case "facebook":
            return (
              <div style={{ ...embedDiv }}>
                <FacebookEmbed className="w-full rounded-xl" url={props.url} />
              </div>
            );
          case "linkedin":
            return (
              <div style={{ ...embedDiv }}>
                <LinkedInEmbed {...embedProps} />
              </div>
            );
          case "pinterest":
            return (
              <div style={{ ...embedDiv }}>
                <PinterestEmbed {...embedProps} />
              </div>
            );
        }
      }
    }
  };

  return (
    <div>
      <div className="rounded-xl flex flex-col gap-2 bg-gray-100 border-gray-200 max-w-72 p-4 border-2">
        <div className=" flex justify-between">
          <div className="flex items-center gap-5">
            <div className="p-2   rounded-2xl">
              <h3>
                {props.type === "notes" || props.type === "docs" ? (
                  <  File className=" w-8 h-8 p-2  rounded-2xl bg-white" />
                ) : props.url ? (
                  <img
                    className="w-7 p-1.5 bg-gray-200 rounded-2xl"
                    src={getFavicon(props.url)}
                    alt="favicon"
                  />
                ) : null}
              </h3>
            </div>
            <div className="font-semibold tex-normal">{props.title}</div>
          </div>

          <div className="flex gap-2 items-center">
            <div>
              <Plusicon size="md" />
            </div>
            <div className="pr-2">
              <Bin onClick={()=>{
                DelfromBackend()
                removecard(props._id);
              }}  className="cursor-pointer hover:text-gray-500" />
            </div>
          </div>
        </div>
        <div className="">{render()}</div>
                
          <div  className="  px-3 flex justify-between  ">
           {props.type=="notes"||props.type=="docs" ?<div className="bg-gray-300 p-2 rounded-2xl hover:bg-gray-500 hover:cursor-pointer"><Expand/></div>:<div className="bg-gray-200 p-1 rounded-2xl hover:bg-gray-300  hover:cursor-pointer"><a href={props.url} target="_blank" rel="noopener noreferrer"><Goto/></a></div>} 
           
            <div className="text-xs font flex items-center justify-center">{props.date.toLocaleString()}</div>
          </div>
      
      
      </div>
    </div>
  );
}

export default Card;
