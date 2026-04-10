export default function FilterButtons({ filterbutton, setfilterbutton}) {
  return (
    <div className="filter-buttons border rounded p-3 mb-3">
      <button item-filter="all" className= {`btn  me-1 ${
        filterbutton == "all" ? "btn-primary" : "btn-secondary"}`} onClick={() => setfilterbutton("all")} >
        All
      </button>
      <button item-filter="incomplete" className= {`btn  me-1 ${
        filterbutton == "incomplete" ? "btn-primary" : "btn-secondary"}`} onClick={() => setfilterbutton("incomplete")}>
        Incomplete
      </button>
      <button item-filter="completed" className= {`btn  me-1 ${
        filterbutton == "completed" ? "btn-primary" : "btn-secondary"}`} onClick={() => setfilterbutton("completed")}>
        Completed
      </button>
    </div>
  );
}
