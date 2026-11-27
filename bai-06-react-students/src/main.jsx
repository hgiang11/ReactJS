import ReactDOM from "react-dom/client";
import "./index.css";

const students = [
  { company: "Alfreds Futterkiste", contact: "Maria Anders", country: "Germany" },
  { company: "Centro comercial Moctezuma", contact: "Francisco Chang", country: "Mexico" },
  { company: "Ernst Handel", contact: "Roland Mendel", country: "Austria" },
  { company: "Island Trading", contact: "Helen Bennett", country: "UK" },
  { company: "Laughing Bacchus Winecellars", contact: "Yoshi Tannamuri", country: "Canada" },
];

const element = (
  <div>
    <h1>Students</h1>
    <table>
      <thead>
        <tr>
          <th>Company</th>
          <th>Contact</th>
          <th>Country</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, index) => (
          <tr key={index}>
            <td>{student.company}</td>
            <td>{student.contact}</td>
            <td>{student.country}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element);
