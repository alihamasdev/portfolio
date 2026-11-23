import { type NextConfig } from "next";

export default {
	reactStrictMode: true,
	async redirects() {
		return [
			{
				source: "/projects/:slug*",
				destination: "/#projects",
				permanent: true,
			},
			{
				source: "/projects",
				destination: "/#projects",
				permanent: true,
			},
			{
				source: "/about",
				destination: "/",
				permanent: true,
			},
			{
				source: "/contact",
				destination: "/",
				permanent: true,
			},
		];
	},
} satisfies NextConfig;
