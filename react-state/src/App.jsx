import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "./index.css";
import Header from "./components/Header";
import AddItemForm from "./components/AddItemForm";
import FilterButtons from "./components/FilterButtons";
import ListItems from "./components/ListItems";
import ClearButton from "./components/ClearButton";
import { useState } from "react";

const urunler = [
  { id: 1, name: "Yumurta", completed: true },
  { id: 2, name: "Peynir", completed: true },
  { id: 3, name: "Zeytin", completed: false },
  { id: 4, name: "Et", completed: false },
  { id: 5, name: "Tavuk", completed: true },
];

export default function App() {
  const [items, setItems] = useState(urunler);
  const [filterbutton, setfilterbutton] = useState("all");

  function handleAddItem(item) {
    setItems((items) => [...items, item]);
  }

  function handleDeleteItem(id) {
    /* filter methodu dizi içerisindeki elemanları içerisine yazdığımız koşullara göre eler ve yeni bir liste haline getirir. */ 
    setItems((items) => items.filter((i) => i.id != id));
  }

  function handleUpdateItem(id) {
    const updatedItems = (items) => 
      // Bu değer ...item , bütün bir urunler listesini alıp yeni yere kopyalar işte bunu yaparken bizde araya girip , işlemi yaparken şöyle bir id'ye denk gelirsen git bunun completed değerini false yap demiş oluruz.
      items.map((item) => 
        item.id == id ? { ...item, completed: !item.completed } : item
      );
    setItems(updatedItems)
  }

  return (
    <div className="container">
      <Header />
      <AddItemForm onAddItem={handleAddItem} />
      <FilterButtons filterbutton={filterbutton} setfilterbutton={setfilterbutton} />
      <ListItems items={items} onDeleteItem={handleDeleteItem} onUpdateItem={handleUpdateItem} filterbutton={filterbutton} />
      <ClearButton />
    </div>
  );

}
