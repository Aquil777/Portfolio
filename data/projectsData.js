import { v4 as uuidv4 } from 'uuid';
import {
	FiFacebook,
	FiInstagram,
	FiLinkedin,
	FiGithub,
} from 'react-icons/fi';

export const projectsData = [
	{
		id: 1,
		title: 'Digital Library',
		url: '#',
		category: 'Web Application',
		img: '/images/web-project-2.jpg',
		ProjectHeader: {
			title: 'Digital Library',
			publishDate: 'Jan 11, 2025',
			tags: 'UI / Fullstack',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Google Health Platform',
				img: '/images/ui-project-1.jpg',
			},
			{
				id: uuidv4(),
				title: 'Google Health Platform',
				img: '/images/web-project-2.jpg',
			},
			{
				id: uuidv4(),
				title: 'Google Health Platform',
				img: '/images/mobile-project-2.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Client',
			GithubUrl: 'https://github.com/Aquil777/Biblioteca-Digital',
			CompanyInfo: [
				{
					id: uuidv4(),
					title: 'Name',
					details: 'Abdul Jr., Alexandre Jr.',
				},
				{
					id: uuidv4(),
					title: 'Services',
					details: 'UI / Fullstack',
				},
				{
					id: uuidv4(),
					title: 'Phone',
					details: 'Unavailable',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'A web-based system that allows users to manage book loans, returns, and renewals with alerts for due dates',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'HTML',
						'CSS',
						'JavaScript',
						'PHP',
						'Bootstrap',
						'Figma',
					],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
				{
					id: uuidv4(),
					details:
						'One of the main challenges in this project was handling user authentication and authorization. You need a secure way to manage logins, ensuring only authorized users can access or modify specific resources. This includes implementing role-based access control so that regular users, librarians, and admins have different permissions.',
				},
				{
					id: uuidv4(),
					details:
						'Security must always be a priority. Preventing SQL Injection, XSS, and CSRF attacks is crucial to avoid unauthorized access or data breaches. Password encryption and secure API calls are necessary to protect user data.',
				},
				{
					id: uuidv4(),
					details:
						'User interface and experience play a huge role in adoption. If the UI is not intuitive, users might struggle to find books or manage reservations. Therefore, a good UI/UX design is essential to ensure a positive user experience.',
				},
				{
					id: uuidv4(),
					details:
						'Database design and performance optimization are also critical. If the system is not well-structured, queries can become slow, especially as the number of books and users increases. Therefore, a well-designed database with appropriate indexes is necessary to optimize performance.',
				},
			],
		},
	},
	{
		id: 2,
		title: 'Albaraka Grocery Store',
		url: '#',
		category: 'UI / UX Design / Frontend',
		img: '/images/syspdv.jpg',
		ProjectHeader: {
			title: 'Albaraka Grocery Store',
			publishDate: 'In development',
			tags: 'Web Application',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Albaraka Grocery Store',
				img: '/images/sistemapdv.png',
			},
			{
				id: uuidv4(),
				title: 'Phoenix Digital Agency',
				img: '/images/stock.jpg',
			},
			{
				id: uuidv4(),
				title: 'Phoenix Digital Agency',
				img: '/images/syspdv.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Client',
			GithubUrl: null,
			CompanyInfo: [
				{
					id: uuidv4(),
					title: 'Name',
					details: 'Albaraka',
				},
				{
					id: uuidv4(),
					title: 'Services',
					details: 'UI Design & Frontend Development',
				},
				{
					id: uuidv4(),
					title: 'Website',
					details: 'Unavailable',
				},
				{
					id: uuidv4(),
					title: 'Phone',
					details: 'Unavailable',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Design and develop the frontend of a web-based POS and inventory management system tailored for a grocery store, ensuring an intuitive user experience, efficient sales processing, and streamlined stock control.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'HTML',
						'CSS',
						'JavaScript',
						'Figma',
						'TailwindCSS',
					],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
				{
					id: uuidv4(),
					details:
						'The system needs to accommodate non-tech-savvy users, like cashiers or store managers. Designing a clean, intuitive interface that minimizes clicks, speeds up the checkout process, and avoids errors is crucial for a smooth workflow — especially during peak hours.',
				},
				{
					id: uuidv4(),
					details:
						'The inventory system must reflect changes immediately after each sale, return, or stock adjustment. Delays in updates could lead to overselling products or inaccurate stock counts, causing disruptions in store operations. Ensuring seamless synchronization between the POS frontend and backend database is essential.',
				},
				{
					id: uuidv4(),
					details:
						'The system should handle large product databases, high transaction volumes, and multiple users without slowing down. Poor performance could frustrate customers and staff, leading to longer queues and potential revenue loss. Implementing efficient data fetching, caching, and load management is key.',
				},
				{
					id: uuidv4(),
					details:
						'Errors like barcode scanner failures, incorrect product entries, or payment issues need user-friendly error messages and quick recovery options. Additionally, if the internet goes down, the POS system should still allow transactions and sync data once reconnected — ensuring uninterrupted sales.',
				},
			],
		},
	},
	{
		id: 3,
		title: 'Spotify Clone',
		url: '#',
		category: 'Frontend',
		img: '/images/spotify-clone.png',
		ProjectHeader: {
			title: 'Spotify Clone',
			publishDate: 'Feb 14, 2025',
			tags: 'Frontend',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Kabul Project Management UI',
				img: '/images/spotify-clone.png',
			},
			{
				id: uuidv4(),
				title: 'Kabul Project Management UI',
				img: '/images/spotifyreact.jpg',
			},
			{
				id: uuidv4(),
				title: 'Kabul Project Management UI',
				img: '/images/spotify-responsive.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Client',
			GithubUrl: 'https://github.com/Aquil777/Spotify-Clone',
			CompanyInfo: [
				{
					id: uuidv4(),
					title: 'Name',
					details: 'Personal Project',
				},
				{
					id: uuidv4(),
					title: 'Services',
					details: 'Frontend Development',
				},
				{
					id: uuidv4(),
					title: 'Phone',
					details: '877 937 188',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Deepen my understanding of React through hands-on development of a functional, real-world project.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'HTML',
						'CSS',
						'JavaScript',
						'React',
						'REST API',
					],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
				{
					id: uuidv4(),
					details:
						'Organizing components efficiently is crucial in React. Deciding which parts should be reusable, how to manage state between them, and ensuring the code stays clean and maintainable can be tricky — especially in larger projects.',
				},
				{
					id: uuidv4(),
					details:
						'Managing state across multiple components becomes complex as the app grows. Choosing between local state (useState), context (useContext), or more advanced tools like Redux can be challenging, particularly when ensuring data flows smoothly without unnecessary re-renders.',
				},
				{
					id: uuidv4(),
					details:
						'Fetching data from a self made API and handling errors, loading states, and performance optimization requires thoughtful design. Ensuring the UI remains responsive while waiting for data is another challenge that affects user experience.',
				},
				{
					id: uuidv4(),
					details:
						'Combining CSS with React to create a responsive, visually appealing interface can be a balancing act. Ensuring the design adapts seamlessly to different devices while maintaining a clean layout takes practice and iteration.',
				},
			],
		},
	},
	{
		id: 4,
		title: 'Puls3Gym',
		url: '#',
		category: 'UI/UX Design/Frontend',
		img: '/images/Puls3GymIcon.jpg',
		ProjectHeader: {
			title: 'Puls3Gym',
			publishDate: 'Jan 26, 2025',
			tags: 'Web Application',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Kabul Cloud Storage Platform',
				img: '/images/Puls3GymIcon.jpg',
			},
			{
				id: uuidv4(),
				title: 'Kabul Cloud Storage Platform',
				img: '/images/gym.jpg',
			},
			{
				id: uuidv4(),
				title: 'Kabul Cloud Storage Platform',
				img: '/images/gymweb.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Client',
			GithubUrl: 'https://github.com/Aquil777/PulseGym',
			CompanyInfo: [
				{
					id: uuidv4(),
					title: 'Name',
					details: 'Personal Project',
				},
				{
					id: uuidv4(),
					title: 'Services',
					details: 'UI Design & Frontend Development',
				},
				{
					id: uuidv4(),
					title: 'Phone',
					details: '877 937 188',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Create a responsive and visually appealing design for the gym website, ensuring it looks great on all devices.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'HTML',
						'CSS',
						'JavaScript',
						'Bootstrap',
						'Webflow',
					],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
				{
					id: uuidv4(),
					details:
						'Ensuring the website adjusts well to different screen sizes (desktop, tablet, mobile) can be complex, especially when balancing aesthetics and usability across devices. The challenge lies in making the design flexible while maintaining consistency and a smooth experience.',
				},
				{
					id: uuidv4(),
					details:
						'Creating a seamless booking system for classes, membership sign-ups, and personalized user accounts. Ensuring these features are intuitive and bug-free requires both backend and frontend integration.',
				},
				{
					id: uuidv4(),
					details:
						'The website needs to be fast, especially for media-heavy pages with images, videos, and schedules. Optimizing assets and implementing lazy loading is necessary to ensure smooth performance and a good user experience.',
				},
				{
					id: uuidv4(),
					details:
						'Keeping the gym content updated (e.g., class schedules, trainer info, promotions) can be time-consuming.',
				},
			],
		},
	},
	{
		id: 5,
		title: 'Driver Drowsiness Detector',
		url: 'https://github.com/Aquil777/Drowsiness-Detector/releases/latest',
		category: 'Mobile Application',
		img: '/images/drowsiness-detector.jpeg',
		ProjectHeader: {
			title: 'Driver Drowsiness Detector',
			publishDate: 'May 2025',
			tags: 'Android / AI / Computer Vision',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Driver Drowsiness Detector',
				img: '/images/drowsiness-detector.jpeg',
			},
			{
				id: uuidv4(),
				title: 'Driver Drowsiness Detector — Monitoring Screen',
				img: '/images/drowsiness-monitoring.jpg',
			},
			{
				id: uuidv4(),
				title: 'Driver Drowsiness Detector — Settings Screen',
				img: '/images/drowsiness-settings.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Project',
			GithubUrl: 'https://github.com/Aquil777/Drowsiness-Detector',
			CompanyInfo: [
				{
					id: uuidv4(),
					title: 'Name',
					details: 'Final Year Project (TCC)',
				},
				{
					id: uuidv4(),
					title: 'Services',
					details: 'Android Development / Machine Learning',
				},
				{
					id: uuidv4(),
					title: 'Platform',
					details: 'Android',
				},
				{
					id: uuidv4(),
					title: 'Phone',
					details: '877 937 188',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				"Build a real-time Android application capable of detecting driver fatigue using the smartphone's front camera and a custom-trained on-device AI model, alerting the driver through sound and vibration before a drowsy incident occurs.",
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Java',
						'Android SDK',
						'TensorFlow Lite',
						'MobileNetV2',
						'ML Kit',
						'Python',
						'Kaggle (GPU)',
					],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
				{
					id: uuidv4(),
					details:
						'Training a reliable fatigue detection model required combining two large datasets — NTHU-DDD and UTA-RLDD — totalling over 70,000 images. Balancing the classes, applying CLAHE preprocessing, and fine-tuning MobileNetV2 on a Tesla P100 GPU resulted in a model achieving 89% accuracy with 93% recall on the fatigue class.',
				},
				{
					id: uuidv4(),
					details:
						'The preprocessing pipeline on Android had to exactly mirror the training pipeline: grayscale conversion using BT.601 coefficients, a manual CLAHE implementation with bilinear interpolation across an 8x8 grid, and normalization to the [-1, 1] range — all without any native OpenCV support on the device.',
				},
				{
					id: uuidv4(),
					details:
						'Running inference at a usable frame rate while keeping the app responsive required careful concurrency design. Camera frames are captured from the PreviewView on the main thread, processed and classified on a dedicated executor, and results are posted back to the UI — with NNAPI and GPU delegate fallbacks for performance.',
				},
				{
					id: uuidv4(),
					details:
						"A personal calibration flow was implemented to adapt the detection threshold to each individual driver's facial features and lighting conditions. The system captures samples with open and closed eyes over 10 seconds, computes a personal threshold at their midpoint, and combines it with a dynamic ambient light offset from the device's light sensor.",
				},
			],
		},
	},
	{
		id: 6,
		title: 'Restaurant Frontend',
		url: '#',
		category: 'Frontend',
		img: '/images/pic1-restaurant.jpg',
		ProjectHeader: {
			title: 'Restaurant Frontend',
			publishDate: 'June 2025',
			tags: 'Frontend / UI / UX',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Restaurant Frontend — Home Screen',
				img: '/images/pic1-restaurant.jpg',
			},
			{
				id: uuidv4(),
				title: 'Restaurant Frontend — Menu Screen',
				img: '/images/pic2-restaurant.jpg',
			},
			{
				id: uuidv4(),
				title: 'Restaurant Frontend — Cart Screen',
				img: '/images/pic3-restaurant.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Project',
			GithubUrl: 'https://github.com/Aquil777/Restaurant-Frontend',
			CompanyInfo: [
				{
					id: uuidv4(),
					title: 'Name',
					details: 'Self Made Project',
				},
				{
					id: uuidv4(),
					title: 'Services',
					details: 'Frontend Development / UI Design',
				},
				{
					id: uuidv4(),
					title: 'Platform',
					details: 'Web',
				},
				{
					id: uuidv4(),
					title: 'Phone',
					details: '877 937 188',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				"Create a visually appealing and user-friendly interface for a restaurant website, ensuring it's easy to navigate and visually appealing.",
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Nextjs',
						'Bootstrap',
						'React',
						'JavaScript',
						'HTML',
						'CSS',
					],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
				{
					id: uuidv4(),
					details:
						'Ensuring a seamless and performant user experience by leveraging Next.js for server-side rendering and static site generation, which significantly improved the initial load time and SEO for the restaurant menu.',
				},
				{
					id: uuidv4(),
					details:
						'Creating a highly responsive layout that maintains the visual elegance of a high-end restaurant across all screen sizes, using a combination of Bootstrap’s grid system and custom CSS for fine-tuned UI components.',
				},
				{
					id: uuidv4(),
					details:
						'Developing an intuitive food ordering flow and cart management system using React state hooks, ensuring that users can easily customize their orders and manage items without page reloads.',
				},
				{
					id: uuidv4(),
					details:
						'Optimizing high-resolution food imagery to provide a premium visual experience while maintaining fast performance and low bandwidth usage, essential for users browsing on mobile networks.',
				},
			],
		},
	},
	{
		id: 7,
		title: 'Vibea — Music Streaming UI',
		url: 'https://vibea.onrender.com/',
		category: 'Web Application',
		img: '/images/vibea-main.png', // Certifica-te que a imagem existe
		ProjectHeader: {
			title: 'Vibea — Music Streaming UI',
			publishDate: 'July 2025',
			tags: 'Web Application / UI Design / Frontend',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Vibea — Home Screen',
				img: '/images/vibea-main.png',
			},
			{
				id: uuidv4(),
				title: 'Vibea — Player View',
				img: '/images/vibea-home.png',
			},
			{
				id: uuidv4(),
				title: 'Vibea — Library & Playlists',
				img: '/images/vibea-detail.png',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Project',
			GithubUrl: 'https://github.com/Aquil777/Vibea',
			CompanyInfo: [
				{
					id: uuidv4(),
					title: 'Name',
					details: 'Personal Project',
				},
				{
					id: uuidv4(),
					title: 'Services',
					details: 'Frontend Development / UI Design',
				},
				{
					id: uuidv4(),
					title: 'Platform',
					details: 'Web',
				},
				{
					id: uuidv4(),
					title: 'Phone',
					details: '877 937 188',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				"Develop a modern, high-performance music player interface for Android that prioritizes album art aesthetics and intuitive navigation, providing a seamless 'vibe' for users to discover and play their favorite tracks.",
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: [
						'Nextjs',
						'Tailwind CSS',
						'React',
						'TypeScript',
						'HTML',
					],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
                {
                    id: uuidv4(),
                    details:
                        'Managing global audio state across the web application to ensure smooth, uninterrupted music playback while the user navigates between different routes, library views, and playlists.',
                },
                {
                    id: uuidv4(),
                    details:
                        'Designing a dynamic interface that analyzes the current track’s album art to extract dominant colors on the fly, applying them as CSS variables for an immersive and cohesive visual experience.',
                },
                {
                    id: uuidv4(),
                    details:
                        'Handling HTML5 audio events and browser autoplay policies efficiently. This includes building custom controls for play/pause logic, precise progress bar tracking, and volume management.',
                },
                {
                    id: uuidv4(),
                    details:
                        'Creating a fully responsive web layout that adapts seamlessly from desktop monitors to mobile screens, featuring a persistent mini-player that transitions smoothly into a detailed, full-screen playback view.',
                },
            ],
		},
	},
		{
		id: 8,
		title: 'SQL Data Warehouse',
		url: 'https://github.com/Aquil777/sql-data-warehouse-project',
		category: 'Data Engineering',
		img: '/images/data_model.png',
		ProjectHeader: {
			title: 'SQL Data Warehouse',
			publishDate: 'Oct 2026',
			tags: 'SQL Server / ETL / Data Modelling / Analytics',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Data Warehouse — Architecture',
				img: '/images/data_model.png',
			},
			{
				id: uuidv4(),
				title: 'Data Warehouse — Star Schema',
				img: '/images/data_flow.png',
			},
			{
				id: uuidv4(),
				title: 'Data Warehouse — Analytics',
				img: '/images/data_integration.png',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Project',
			GithubUrl: 'https://github.com/Aquil777/sql-data-warehouse-project',
			CompanyInfo: [
				{ id: uuidv4(), title: 'Name', details: 'Personal Project' },
				{ id: uuidv4(), title: 'Services', details: 'Data Engineering / Analytics' },
				{ id: uuidv4(), title: 'Platform', details: 'SQL Server' },
				{ id: uuidv4(), title: 'Phone', details: '877 937 188' },
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails:
				'Build a modern data warehouse in SQL Server that integrates CRM and ERP sales data into an analysis-ready model.',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: ['SQL Server', 'T-SQL', 'ETL', 'Star Schema'],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
				{
					id: uuidv4(),
					details:
						'Organising the pipeline into Bronze, Silver and Gold layers, with stored procedures that load six CSV files from CRM and ERP sources using BULK INSERT.',
				},
				{
					id: uuidv4(),
					details:
						'Cleaning and standardising the data: removing duplicate customers, fixing invalid dates and sales values, and normalising codes for gender, marital status, country and product line.',
				},
				{
					id: uuidv4(),
					details:
						'Modelling a star schema with customer and product dimensions and a sales fact view, using surrogate keys to connect them.',
				},
				{
					id: uuidv4(),
					details:
						'Analysing sales with window functions and CTEs: trends over time, running totals, year-over-year performance, rankings and customer segmentation.',
				},
			],
		},
	},
	{
		id: 9,
		title: 'Coming Soon',
		url: '#',
		category: 'Mobile Application',
		img: '/images/coming-soon.jpg',
		ProjectHeader: {
			title: 'Coming Soon',
			publishDate: 'No release date yet',
			tags: 'No information yet',
		},
		ProjectImages: [
			{
				id: uuidv4(),
				title: 'Coming Soon',
				img: '/images/coming-soon.jpg',
			},
			{
				id: uuidv4(),
				title: 'Coming Soon',
				img: '/images/coming-soon.jpg',
			},
			{
				id: uuidv4(),
				title: 'Coming Soon',
				img: '/images/coming-soon.jpg',
			},
		],
		ProjectInfo: {
			ClientHeading: 'About Client',
			GithubUrl: null,
			CompanyInfo: [
				{
					id: uuidv4(),
					title: 'Name',
					details: 'No information yet',
				},
				{
					id: uuidv4(),
					title: 'Services',
					details: 'No information yet',
				},
				{
					id: uuidv4(),
					title: 'Website',
					details: 'No URL yet',
				},
				{
					id: uuidv4(),
					title: 'Phone',
					details: '877 937 188',
				},
			],
			ObjectivesHeading: 'Objective',
			ObjectivesDetails: 'No info yet',
			Technologies: [
				{
					title: 'Tools & Technologies',
					techs: ['Python'],
				},
			],
			ProjectDetailsHeading: 'Challenge',
			ProjectDetails: [
				{
					id: uuidv4(),
					details: 'No info yet',
				},
			],
		},
	},
];