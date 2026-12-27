// Edit this file anytime to update your details, certifications, or projects.

export const site = {
	name: 'Eulesis Jonh V. Culaba',
	navName: 'Eulesis Culaba',
	role: 'Cybersecurity, Network & Web Developer',
	tagline:
		'Hardware-first technologist certified in cybersecurity and networking, building reliable systems and backend applications with Laravel and C# ASP.NET MVC.',
	about:
		"Based in Davao City, Philippines, my strongest foundation is in computer hardware, network infrastructure, and cybersecurity—backed by certifications in both security and networking. Alongside physical systems and network defense, I build structured web applications using Laravel and C# ASP.NET MVC, giving me a practical view from bare-metal hardware all the way to the application layer.",
	email: 'you@example.com',
	location: 'Davao City, Philippines',
	availability: 'Open to IT, Network, Security & Dev roles',
	resumeUrl: '#',
	photo: '/profile.jpg',
	certifications: [
		'Cybersecurity Certification — Passed',
		'Network Certification — Passed',
	],
	socials: [
		{ label: 'GitHub', url: 'https://github.com/julreyros123' },
		{ label: 'LinkedIn', url: 'https://linkedin.com/in/yourname' },
	],
	skills: [
		'Hardware & Diagnostics',
		'Network Configuration',
		'Cybersecurity',
		'Laravel (PHP)',
		'C# / ASP.NET MVC',
		'Server & OS Setup',
		'SQL Databases',
		'System Hardening',
	],
};

export interface Project {
	year: string;
	title: string;
	description: string;
	tags: string[];
	link?: string;
	linkLabel?: string;
	repo: string;
}

export const projects: Project[] = [
	{
		year: '2026',
		title: 'EJC Fitness Gym — ERP & Management System',
		description:
			'Multi-branch gym ERP built with ASP.NET Core 8.0 and SQL Server featuring membership lifecycle management, general ledger & operating expense analytics, automated PayMongo billing, SignalR real-time dashboards, and hardened security (RBAC, JWT, rate limiting, security audit logs, and 70+ xUnit tests).',
		tags: ['C#', 'ASP.NET Core 8.0', 'SQL Server', 'SignalR', 'PayMongo', 'RBAC & Security'],
		repo: 'https://github.com/julreyros123/EJCFitnessGym',
	},
	{
		year: '2026',
		title: 'Walletly (Cbudget)',
		description:
			'Offline-first allowance (baon) tracker, savings vault, and risk-free virtual investing simulator for students. Built with React Native (Expo), TypeScript, Tamagui, local SQLite with an offline sync queue, and Supabase PostgreSQL (Row-Level Security), backed by 354 Jest unit tests.',
		tags: ['TypeScript', 'React Native (Expo)', 'SQLite', 'Supabase / PostgreSQL', 'Tamagui', 'Jest'],
		link: 'https://github.com/julreyros123/walletly/releases/latest',
		linkLabel: 'APK Release',
		repo: 'https://github.com/julreyros123/walletly',
	},
];
