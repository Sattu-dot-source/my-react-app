import Welcome from "./component/Welcome";
import Person from "./component/Person";

export default function App() {
  return (
    <div>
      <Welcome />
      <hr/>
      <Person name="John" age={30} />
    </div>
  );
}