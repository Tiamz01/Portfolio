import { Routes, Route } from "react-router-dom";
import { Contact, Navbar, Footer } from "./component";
import Home from "./component/Home.jsx";

function App() {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route
				path="/contact"
				element={
					<div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col">
						<Navbar />
						<div className="flex-1">
							<Contact standalone />
						</div>
						<Footer />
					</div>
				}
			/>
			<Route path="*" element={<Home />} />
		</Routes>
	);
}

export default App;
