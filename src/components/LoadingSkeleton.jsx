export default function LoadingSkeleton() {
	return Array.from({ length: 10 }).map((_, i) => (
		<tr key={i} className="border-b border-zinc-800/60 animate-pulse">
			<td className="px-6 py-4">
				<div className="h-4 w-5 rounded bg-zinc-800" />
			</td>
			<td className="px-6 py-4">
				<div className="flex items-center gap-3">
					<div className="h-8 w-8 rounded-full bg-zinc-800" />
					<div className="flex flex-col gap-1.5">
						<div className="h-3.5 w-24 rounded bg-zinc-800" />
						<div className="h-2.5 w-10 rounded bg-zinc-800/60" />
					</div>
				</div>
			</td>
			<td className="px-6 py-4">
				<div className="h-3.5 w-24 rounded bg-zinc-800 ml-auto" />
			</td>
			<td className="px-6 py-4">
				<div className="h-3.5 w-16 rounded bg-zinc-800 ml-auto" />
			</td>
			<td className="px-6 py-4">
				<div className="h-3.5 w-24 rounded bg-zinc-800 ml-auto" />
			</td>
		</tr>
	));
}
