import React from "react";
import {
	Navbar,
	Hero,
	ClientsTrust,
	Capabilities,
	VisionGoals,
	Portfolio,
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
				<ClientsTrust />
				<Capabilities />
				<VisionGoals />
				<Portfolio />
				<About />
				<Contact />
			</main>
			<Footer />
		</div>
	);
};

export default Home;
