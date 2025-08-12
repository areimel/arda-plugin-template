export function HeroTitle({ brand }) {
	// Split tagline into words for gradient effect on last word
	const words = brand.tagline.split(' ')
	const lastWord = words.slice(-1)[0]
	const otherWords = words.slice(0, -1).join(' ')
	
	return (
		<h1 className="text-4xl font-bold tracking-tight sm:text-6xl font-mono">
			{otherWords}{' '}
			<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
				{lastWord}
			</span>
		</h1>
	)
}