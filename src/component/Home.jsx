import React from "react";
import {
	Navbar,
	Hero,
	Capabilities,
	Portfolio,
	LogisticsBlueprint,
	Skills,
	About,
	Contact,
	Footer,
} from "./index";

const Home = () => {
	return (
		<div id="home" className="min-h-screen bg-[#070B14] text-slate-100">
			<Navbar />
			<main>
				<Hero />
				<Capabilities />
				<Portfolio />
				<LogisticsBlueprint />
				<Skills />
				<About />
				<Contact />
			</main>
			<Footer />
		</div>
	);
};

export default Home;
