import { useEffect, useState } from "react";
import { Plusicon, ShareIcon } from "../assets/icons/Plus";
import { Button } from "../components/Buttons";
import Sidebar from '../components/Sidebar'
import Contentmodel from './Contentmodel'
import Card from "../components/Card";
import useDataStore from "../components/useDataStore";
import api from "../axios/instance";


function Dashboard() {
  const [Open, setOpenModule] = useState(false);
  const cards=useDataStore((state)=>state.cards);
 const addcard=useDataStore((state=>state.addCard))
useEffect(() => {
  const content = async () => {
 const res=   await api.get("api/v1/contents", {
      headers: { 
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json"
      }
    });
 console.log({"content":res.data})
    //addcard(res.data)
        const userContent = res.data.map((item: any) => ({
        title: item.title,
        type: item.type,
        url: item.link,
        date: new Date(),
       _id:item._id,
       content:item.text
        
           
         // or use item.createdAt if available
      }));
      addcard(userContent)
  };
  content();
}, []);

  return (
    <>
      <div className="h-screen w-screen flex relative ">
        {/* Sidebar */}
        <Sidebar/> 
        
        {/* Main content area with left margin to account for sidebar */}
        <div className=" ml-64 flex flex-col  w-full h-full bg-gray-100 pl-4">
          {/* Content Modal with high z-index */}
          <div className="relative z-50">
            <Contentmodel Open={Open} setOpenModule={setOpenModule}/>
          </div>
          
          {/* Header with buttons */}
          <div className="flex justify-end top-0 pr-10 mt-6 gap-5"> 
            
              <Button
                startIcon={<ShareIcon size="md" />}
                variant="primary"
                text="Share"
                size="md"
              />
              <Button
                startIcon={<Plusicon size="lg" />}
                size="md"
                variant="secondary"
                text="Add Content"
                onClick={() => {
                  setOpenModule(true);
                 
                }}
              />
          
          </div>
          
          {/* Cards section */}
          <div className="flex gap-4 mt-12 ">
          {cards.map((card ,index)=>{
           return (<Card 
             _id={card._id}
            key={index}
            title={card.title} 
            type={card.type}
            content={card.content}
            url={card.url}
            date={new Date()}
           
            
            />)
          })}
          
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;