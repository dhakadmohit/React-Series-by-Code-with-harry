import "./App.css";
import Navbar from "./components/Navbar";
import Textforms from "./components/Textforms";

function App() {
	return (
		<div>
			<Navbar title="TextUtil" />
			<div className="content">
				<Textforms label="TextArea" />
			</div>
		</div>
	);
}

export default App;
