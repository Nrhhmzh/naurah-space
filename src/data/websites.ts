export interface Website {
	title: string;
	description: string;
	href?: string;
	theme: "rose" | "lilac" | "peach" | "mint" | "blue" | "butter";
}

export const websites: Website[] = [
	{
		title: "Portfolio",
		description: "My portfolio, selected work, and a little introduction to what I do.",
		href: "https://naurahhamizah.netlify.app/",
		theme: "mint",
	},
	{
		title: "Naurah's Kitchen",
		description: "A growing collection of recipes and things I love to cook.",
		href: "https://naurahkitchen.netlify.app/",
		theme: "peach",
	},
	{
		title: "Becky's Paws",
		description: "A warm introduction to my cat-sitting service for customers looking for someone to care for their cats.",
		href: "https://beckypaws.netlify.app/",
		theme: "lilac",
	},
	{
		title: "Roam with Naurah",
		description: "A travel project is on its way. Check back soon for the first stop.",
		theme: "rose",
	},
];