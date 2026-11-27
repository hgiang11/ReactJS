import ReactDOM from "react-dom/client";
import "./index.css";

const element = (
  <div className="container">
    <div className="card">
      <div className="card--header"></div>
      <div className="card--body">
        <img
          className="avatar"
          src="https://i.pravatar.cc/200"
          alt="Avatar"
        />
        <p className="text-header">Cần Tuấn Anh</p>
        <p className="text-sub">
          Sinh viên đang học lập trình Java backend và ReactJS.
        </p>
        <button className="btn">FOLLOW</button>
      </div>
    </div>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element);