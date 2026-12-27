import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

export default function ImageLightbox({ images, initialIndex = 0, onClose }) {
	const [current, setCurrent] = useState(initialIndex);

	const handlePrev = useCallback(() => {
		setCurrent((i) => (i - 1 + images.length) % images.length);
	}, [images.length]);

	const handleNext = useCallback(() => {
		setCurrent((i) => (i + 1) % images.length);
	}, [images.length]);

	useEffect(() => {
		const onKey = (e) => {
			if (e.key === 'Escape') onClose();
			if (e.key === 'ArrowLeft') handlePrev();
			if (e.key === 'ArrowRight') handleNext();
		};
		window.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			window.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, [onClose, handlePrev, handleNext]);

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center"
			style={{ background: 'rgba(0,0,0,0.92)' }}
			onClick={onClose}
		>
			{/* Contentor central — não propaga o click para fechar */}
			<div
				className="relative flex items-center justify-center w-full h-full px-10"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Botão fechar */}
				<button
					onClick={onClose}
					className="absolute top-5 right-5 text-white text-3xl font-light leading-none hover:opacity-60 transition-opacity duration-200 z-10"
					aria-label="Fechar"
				>
					✕
				</button>

				{/* Seta esquerda */}
				{images.length > 1 && (
					<button
						onClick={handlePrev}
						className="absolute left-4 text-white text-4xl font-thin hover:opacity-60 transition-opacity duration-200 select-none"
						aria-label="Anterior"
					>
						‹
					</button>
				)}

				{/* Imagem */}
				<div className="relative max-w-3xl w-full max-h-screen"
					style={{ aspectRatio: '9/16' }}>
					<Image
						src={images[current].img}
						alt={images[current].title}
						layout="fill"
						objectFit="contain"
						priority
					/>
				</div>

				{/* Seta direita */}
				{images.length > 1 && (
					<button
						onClick={handleNext}
						className="absolute right-4 text-white text-4xl font-thin hover:opacity-60 transition-opacity duration-200 select-none"
						aria-label="Seguinte"
					>
						›
					</button>
				)}

				{/* Indicador de posição */}
				{images.length > 1 && (
					<div className="absolute bottom-6 flex gap-2">
						{images.map((_, i) => (
							<button
								key={i}
								onClick={() => setCurrent(i)}
								className={`w-2 h-2 rounded-full transition-all duration-200 ${
									i === current
										? 'bg-white scale-125'
										: 'bg-white opacity-30'
								}`}
								aria-label={`Imagem ${i + 1}`}
							/>
						))}
					</div>
				)}
			</div>
		</div>
	);
}