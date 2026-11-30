// All technology logos in src/assets/Technologies, keyed by lowercase file name (e.g. "react").
const logoModules = import.meta.glob('../assets/Technologies/*.svg', { eager: true, import: 'default' });

const logos = Object.fromEntries(
    Object.entries(logoModules).map(([path, url]) => [path.split('/').pop().replace('.svg', '').toLowerCase(), url])
);

// Friendlier display names for logo keys whose file name isn't how the technology is written.
const displayNames = {
    googlecloud: 'Google Cloud',
    express: 'Express',
    mui: 'MUI',
    postman: 'Postman',
    nodejs: 'Node.js',
    nextjs: 'Next.js',
    mysql: 'MySQL',
    postgresql: 'PostgreSQL',
    mongodb: 'MongoDB',
    javascript: 'JavaScript',
    typescript: 'TypeScript',
    github: 'GitHub',
    aws: 'AWS',
    html: 'HTML',
    css: 'CSS',
    json: 'JSON',
    vitejs: 'Vite',
    vercel: 'Vercel',
};

export function getTechLogo(name) {
    return logos[name.toLowerCase()] ?? null;
}

export function getTechName(name) {
    return displayNames[name.toLowerCase()] ?? name;
}
