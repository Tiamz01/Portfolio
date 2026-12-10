import { Routes, Route } from "react-router-dom";
import { Contact, Navbar, Footer, CompanyProfilePage, ProjectsPage } from "./component";
import Home from "./component/Home.jsx";
import BackToTop from "./component/BackToTop.jsx";
import { ThemeProvider } from "./utils/ThemeContext.jsx";

function App() {
	return (
		<ThemeProvider>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/projects" element={<ProjectsPage />} />
				<Route path="/company-profile" element={<CompanyProfilePage />} />
				<Route
					path="/contact"
					element={
						<div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B14] dark:text-slate-100 flex flex-col">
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
			<BackToTop />
		</ThemeProvider>
	);
}

export default App;
