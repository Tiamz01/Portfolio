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
		<div id="home" className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B14] dark:text-slate-100">
			<Navbar />
			<main>
				<Hero />
				<ClientsTrust />
				<Capabilities />
				<VisionGoals />
				<Portfolio previewOnly />
				<About />
				<Contact />
			</main>
			<Footer />
		</div>
	);
};

export default Home;
