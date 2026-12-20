import { Code2 } from "lucide-react";

import {
	BetterAuthIcon,
	BunIcon,
	ConvexIcon,
	DrizzleIcon,
	FigmaIcon,
	NextjsIcon,
	PaperIcon,
	PostgresIcon,
	PrismaIcon,
	ReactIcon,
	ShadcnIcon,
	SupabaseIcon,
	TailwindIcon,
	TanStackIcon,
	TRPCIcon,
	TurborepoIcon,
	TypeScriptIcon,
	VercelIcon,
} from "@/components/icons";

type StackItem = {
	name: string;
	icon: React.ComponentType<React.ComponentProps<"svg">>;
};

const items: StackItem[] = [
	{ name: "React", icon: ReactIcon },
	{ name: "Next.js", icon: NextjsIcon },
	{ name: "TanStack Start", icon: TanStackIcon },
	{ name: "TypeScript", icon: TypeScriptIcon },
	{ name: "Tailwind CSS", icon: TailwindIcon },
	{ name: "shadcn/ui", icon: ShadcnIcon },
	{ name: "tRPC", icon: TRPCIcon },
	{ name: "Prisma", icon: PrismaIcon },
	{ name: "Drizzle", icon: DrizzleIcon },
	{ name: "Supabase", icon: SupabaseIcon },
	{ name: "Convex", icon: ConvexIcon },
	{ name: "Better Auth", icon: BetterAuthIcon },
	{ name: "PostgreSQL", icon: PostgresIcon },
	{ name: "Bun", icon: BunIcon },
	{ name: "Turborepo", icon: TurborepoIcon },
	{ name: "Vercel", icon: VercelIcon },
	{ name: "Figma", icon: FigmaIcon },
	{ name: "Paper", icon: PaperIcon },
];

export function Stack() {
	return (
		<section id="stack" className="section flex scroll-mt-24 flex-col gap-8">
			<div className="flex items-center gap-3">
				<Code2 className="size-5 text-fg" strokeWidth={2} />
				<h2 className="text-xl font-semibold tracking-tight text-fg">Tech Stack</h2>
			</div>

			<ul className="group grid grid-cols-3 justify-center gap-y-4 sm:grid-cols-6">
				{items.map((item) => (
					<li key={item.name} className="group/item flex aspect-square flex-col items-center justify-center gap-3 hover:[&_svg]:scale-110">
						<item.icon
							className="size-10 transition-all duration-300 group-hover:grayscale group-hover/item:grayscale-0"
							aria-hidden="true"
						/>
						<span className="text-xs font-medium text-muted transition-colors group-hover/item:text-fg">{item.name}</span>
					</li>
				))}
			</ul>
		</section>
	);
}
