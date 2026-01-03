import {create} from "zustand"
interface Cardprops {
  title: string;
  type: "url" | "docs" | "notes";
  content?: string;
  url?: string;
  date: Date;
}
interface dataStore{
  cards:Cardprops[];
  addCard:(card:Cardprops)=>void      // now backend must be involved in it 
  removeCard:(index:number)=>void     // now backend must be involved in it 

}
const useDataStore=
create<dataStore>((set)=>({
cards:[],

addCard: (card) =>
  set((state) => ({
    cards: Array.isArray(card) ? [...card, ...state.cards] : [card, ...state.cards],
  })),
removeCard:
(index)=>set((state)=>{const updated=[...state.cards];
  updated.splice(index ,1);
  return {cards:updated} })

}));
export default useDataStore;