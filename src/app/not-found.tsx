import { CompassIcon, HomeIcon } from "lucide-react";
import { type Metadata } from "next";
import Link from "next/link";

import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
	title: `404 · Page Not Found | ${CONTACT.name}`,
	description: "The page you are looking for has moved or does not exist.",
	robots: {
		index: false,
		follow: true,
	},
};

export default function NotFound() {
	return (
		<div className="flex flex-col items-center justify-center py-12 sm:py-30">
			<div className="squircle flex w-full max-w-lg flex-col items-center gap-6 bg-fg/2 p-8 text-center ring-1 ring-border/50 sm:p-12">
				<div className="flex size-16 items-center justify-center rounded-2xl bg-fg/5 text-muted ring-1 ring-border/50">
					<CompassIcon className="size-8 text-fg" strokeWidth={1.75} />
				</div>

				<div className="flex flex-col items-center gap-3">
					<h1 className="font-newsreader text-3xl font-normal tracking-tight text-fg italic sm:text-4xl">Page not found</h1>
					<p className="text-sm leading-relaxed text-pretty text-muted">
						The link you followed may have moved or no longer exists following our recent portfolio redesign.
					</p>
				</div>

				<div className="flex flex-wrap items-center justify-center gap-3">
					<Link
						href="/"
						className="squircle-sm inline-flex items-center gap-2 bg-fg px-4 py-2 text-sm font-semibold text-bg transition-[opacity,transform] duration-150 ease-spring hover:opacity-90 active:scale-[0.98]"
					>
						<HomeIcon className="size-4" />
						<span>Back to Home</span>
					</Link>
				</div>

				<div className="w-full border-t border-border/50 pt-4">
					<p className="text-xs text-muted">
						Looking for something specific? Feel free to reach out directly at{" "}
						<a
							href={`mailto:${CONTACT.email}`}
							className="font-medium text-fg underline decoration-border underline-offset-4 transition-colors hover:decoration-fg"
						>
							{CONTACT.email}
						</a>
					</p>
				</div>
			</div>
		</div>
	);
}
