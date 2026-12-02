import type { ReactNode } from "react";

interface PolicyContentProps {
	children: ReactNode;
}

export default function PolicyContent({
	children,
}: PolicyContentProps) {
	return (
		<article className="min-w-0 max-w-4xl wrap-anywhere text-sm leading-8 text-neutral-400 sm:text-[15px]">
			<div className="[&_p]:mb-5 [&_p:last-child]:mb-0 [&_ul]:my-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-neutral-200 [&_a]:text-neutral-200 [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-neutral-700 [&_a:hover]:text-white [&_a:hover]:decoration-neutral-400">
				{children}
			</div>
		</article>
	);
}
