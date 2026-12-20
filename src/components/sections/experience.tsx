import { Briefcase } from "lucide-react";

type Role = {
	period: string;
	role: string;
};

type Bullet = {
	text: string;
	tooltip?: string;
};

type ExperienceItem = {
	name: string;
	roles: Role[];
	bullets: Bullet[];
	stack: string[];
};

const experiences: ExperienceItem[] = [
	{
		name: "Rankpilot",
		roles: [{ role: "Frontend Developer", period: "May 2025 - Jul 2026 · Contract · Remote" }],
		bullets: [
			{
				text: "Rebuilt and refactored an AI-powered SEO SaaS frontend in React, TypeScript, and Tailwind CSS into a maintainable component system with reusable CVA primitives and consistent UI patterns.",
			},
			{
				text: "Built core customer-facing workflows including a Tiptap rich-text blog editor, Recharts analytics dashboards, and PostHog product analytics tracking.",
			},
			{
				text: "Enhanced the AI content pipeline with multi-provider LLM failover (Anthropic primary with automatic OpenAI fallback) and an automated Sharp image optimization + Cloudflare R2 delivery pipeline.",
			},
			{
				text: "Contributed to CMS publishing integrations and configuration flows across WordPress, Webflow, and Shopify.",
			},
		],
		stack: ["React", "TypeScript", "Tailwind CSS", "Tiptap", "Recharts", "PostHog", "Cloudflare R2"],
	},
	{
		name: "FOGO",
		roles: [{ role: "Frontend Developer", period: "Nov 2024 - Dec 2024 · Freelance" }],
		bullets: [
			{
				text: "Built a responsive admin dashboard UI from Figma designs using Next.js, TypeScript, Tailwind CSS, and shadcn/ui.",
			},
			{
				text: "Implemented modular data tables, management forms, and interactive views wired to structured mock JSON schemas ahead of backend API delivery.",
			},
		],
		stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Figma"],
	},
];

export function Experience() {
	return (
		<section id="experience" className="section flex scroll-mt-24 flex-col gap-8">
			<div className="flex items-center gap-3">
				<Briefcase className="size-5 text-fg" strokeWidth={2} />
				<h2 className="text-xl font-semibold tracking-tight text-fg">Experience</h2>
			</div>

			<ul className="flex flex-col gap-10">
				{experiences.map((experience) => (
					<li key={experience.name} className="flex flex-col gap-3">
						<div className="flex flex-col gap-0.5">
							<p className="text-xs font-medium tracking-wide text-muted">{experience.roles[0].period}</p>
							<h3 className="text-lg font-semibold text-fg">
								{experience.roles[0].role} <span className="font-normal text-muted">at</span>{" "}
								<span className="text-fg">{experience.name}</span>
							</h3>
						</div>

						<ul className="mt-1 flex list-[circle] flex-col gap-2 pl-4 text-sm leading-relaxed text-pretty text-muted">
							{experience.bullets.map((bullet, idx) => (
								<li key={idx}>
									{bullet.tooltip ? (
										<span
											tabIndex={0}
											className="t-tt-trigger group relative inline cursor-help underline decoration-fg/25 decoration-dashed underline-offset-4 focus:outline-none"
										>
											{bullet.text}
											<span role="tooltip" className="t-tt squircle">
												<span className="t-tt-text leading-snug">{bullet.tooltip}</span>
											</span>
										</span>
									) : (
										bullet.text
									)}
								</li>
							))}
						</ul>

						<div className="mt-2 flex flex-wrap gap-1.5">
							{experience.stack.map((tech) => (
								<span key={tech} className="rounded-md bg-fg/4 px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-border/50">
									{tech}
								</span>
							))}
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
