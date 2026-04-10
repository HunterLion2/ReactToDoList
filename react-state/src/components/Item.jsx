export default function Item({ urun , onDeleteItem, onUpdateItem, filterbutton}) {

  if(filterbutton == "incomplete" && urun.completed) {
    return null;
  }
  if(filterbutton == "completed" && urun.completed) {
    return null;
  }

  return (
    <li className="border rounded p-2 mb-1 d-flex">
      <input type="checkbox" className="form-check-input" checked={urun.completed} onChange={() => onUpdateItem(urun.id)}/>
      <div className="item-name" style={
        urun.completed ? {
          textDecoration: "line-through",
          color: "#999",
        } : {}
      } >{urun.name}</div>
      {/* Parametre gönderdiğimiz zaman bu method ile yazmamız gerekiyor () => onDeleteItem(urun.id) , eğer bu şekilde yazarsak onDeleteItem(urun.id) o zaman sayfa çalıştığında fonksüyonda direkt çalışır. */}
      <i className="fs-3 bi bi-x text-danger delete-icon" onClick={() => onDeleteItem(urun.id)}></i>
    </li>
  );
}
