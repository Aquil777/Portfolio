import { useState } from 'react';
import Image from 'next/image';
import { FiClock, FiTag } from 'react-icons/fi';
import PagesMetaHead from '../../components/PagesMetaHead';
import { projectsData } from '../../data/projectsData';
import RelatedProjects from '../../components/projects/RelatedProjects';
import ImageLightbox from '../../components/reusable/ImageLightbox';

function ProjectSingle(props) {
	const [lightboxIndex, setLightboxIndex] = useState(null);

	const { url, ProjectInfo, category, title, ProjectHeader, ProjectImages } = props.project;
	const { GithubUrl, ClientHeading, CompanyInfo, ObjectivesHeading, ObjectivesDetails, Technologies, ProjectDetailsHeading, ProjectDetails } = ProjectInfo;

	const hasLiveUrl = url && url !== '#';
	const hasGithubUrl = GithubUrl && GithubUrl !== '#';

	const isMobileApp = category?.toLowerCase().includes('mobile');

	return (
		<div className="container mx-auto">
			<PagesMetaHead title={title} />

			{/* Header */}
			<div>
				<p className="font-general-medium text-left text-3xl sm:text-4xl font-bold text-primary-dark dark:text-primary-light mt-14 sm:mt-20 mb-7">
					{ProjectHeader.title}
				</p>
				<div className="flex">
					<div className="flex items-center mr-10">
						<FiClock className="text-xl text-ternary-dark dark:text-ternary-light" />
						<span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
							{ProjectHeader.publishDate}
						</span>
					</div>
					<div className="flex items-center">
						<FiTag className="w-4 h-4 text-ternary-dark dark:text-ternary-light" />
						<span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
							{ProjectHeader.tags}
						</span>
					</div>
				</div>
			</div>

			{/* Gallery */}
			<div className="grid grid-cols-1 sm:grid-cols-3 sm:gap-10 mt-12">
				{ProjectImages.map((projectImage, index) => {
					return (
						<div
							className="mb-10 sm:mb-0 cursor-zoom-in"
							key={projectImage.id}
							onClick={() => setLightboxIndex(index)}
						>
							<Image
								src={projectImage.img}
								className="rounded-xl shadow-lg sm:shadow-none max-h-72 object-cover hover:opacity-90 transition-opacity duration-200"
								alt={projectImage.title}
								layout="responsive"
								width={100}
								height={90}
							/>
						</div>
					);
				})}
			</div>

			{/* Lightbox */}
			{lightboxIndex !== null && (
				<ImageLightbox
					images={ProjectImages}
					initialIndex={lightboxIndex}
					onClose={() => setLightboxIndex(null)}
				/>
			)}

			{/* Info */}
			<div className="block sm:flex gap-0 sm:gap-10 mt-14">
				<div className="w-full sm:w-1/3 text-left">
					{/* Single project client details */}
					<div className="mb-7">
						<p className="font-general-regular text-2xl font-semibold text-secondary-dark dark:text-secondary-light mb-2">
							{ClientHeading}
						</p>
						<ul className="leading-loose">
							{CompanyInfo.map((info) => {
								return (
									<li
										className="font-general-regular text-ternary-dark dark:text-ternary-light"
										key={info.id}
									>
										<span>{info.title}: </span>
										<a
											href="#"
											className={
												info.title === 'Website' || info.title === 'Phone'
													? 'hover:underline hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300'
													: ''
											}
											aria-label="Project Website and Phone"
										>
											{info.details}
										</a>
									</li>
								);
							})}
						</ul>
					</div>

					{/* Single project objectives */}
					<div className="mb-7">
						<p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
							{ObjectivesHeading}
						</p>
						<p className="font-general-regular text-primary-dark dark:text-ternary-light">
							{ObjectivesDetails}
						</p>
					</div>

					{/* Single project technologies */}
					<div className="mb-7">
						<p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
							{Technologies[0].title}
						</p>
						<p className="font-general-regular text-primary-dark dark:text-ternary-light">
							{Technologies[0].techs.join(', ')}
						</p>
					</div>

					{/* Links Section */}
					{(hasGithubUrl || hasLiveUrl) && (
						<div className="mb-7">
							<p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
								Links
							</p>
							<div className="flex flex-col gap-3 mt-3">
								{hasGithubUrl && (
									<a
										href={GithubUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="text-gray-400 hover:text-primary-dark dark:hover:text-primary-light duration-300"
										aria-label="GitHub Repository"
									>
										View on GitHub →
									</a>
								)}
								{hasLiveUrl && (
									<a
										href={url}
										target="_blank"
										rel="noopener noreferrer"
										className="text-gray-400 hover:text-primary-dark dark:hover:text-primary-light duration-300"
										aria-label={isMobileApp ? 'Download App' : 'Live Demo'}
									>
										{isMobileApp ? 'Download App →' : 'Live Demo →'}
									</a>
								)}
							</div>
						</div>
					)}
				</div>

				{/* Single project right section details */}
				<div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
					<p className="text-primary-dark dark:text-primary-light text-2xl font-bold mb-7">
						{ProjectDetailsHeading}
					</p>
					{ProjectDetails.map((details) => {
						return details.details ? (
							<p
								key={details.id}
								className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light"
							>
								{details.details}
							</p>
						) : null;
					})}
				</div>
			</div>

			<RelatedProjects />
		</div>
	);
}

export async function getServerSideProps({ query }) {
	const { id } = query;
	return {
		props: {
			project: projectsData.filter(
				(project) => project.id === parseInt(id)
			)[0],
		},
	};
}

export default ProjectSingle;