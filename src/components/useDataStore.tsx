import {create} from "zustand"
interface Cardprops {
  _id:string
  title: string;
  type: "url" | "docs" | "notes";
  content?: string;
  url?: string;
  date: Date;
}
interface dataStore{
  cards:Cardprops[];
  addCard:(card:Cardprops)=>void      // now backend must be involved in it 
  removeCard:(id:string)=>void     // now backend must be involved in it 

}
const useDataStore=
create<dataStore>((set)=>({
cards:[],

addCard: (card) =>
  set((state) => ({
    cards: Array.isArray(card) ? [...card, ...state.cards] : [card, ...state.cards],
  })),

  removeCard: (id) =>
    set((state) => ({
      cards: state.cards.filter((c) => c._id !== id),
    })),

}));
export default useDataStore;