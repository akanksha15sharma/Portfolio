import type { Project } from '@/types';
export const portfolio = {
 name: 'Akanksha Sharma', role: 'Frontend Developer', education: 'B.Tech Computer Science',
 email: '', linkedin: '', resume: '', available: false,
 github: 'https://github.com/akanksha15sharma', leetcode: 'https://leetcode.com/u/Akanksha1508/',
 siteUrl: process.env.NEXT_PUBLIC_SITE_URL || '',
 skills: { Frontend: ['HTML5','CSS3','JavaScript','TypeScript','React.js','Next.js','Tailwind CSS'], Programming: ['C++','Data Structures & Algorithms'], Tools: ['Git','GitHub','VS Code','Vite'] },
 journey: [ {date: 'Education',title:'B.Tech in Computer Science',text:'Building a foundation in computer science, programming, and problem-solving.'},{date:'Frontend foundations',title:'From structure to interaction',text:'Learning to translate ideas into responsive interfaces with HTML, CSS, and JavaScript.'},{date:'Project-based learning',title:'React & TypeScript',text:'Exploring component-driven interfaces, type safety, and modern frontend workflows.'},{date:'Ongoing practice',title:'Data Structures & Algorithms',text:'Developing logical thinking through C++ and algorithmic problem-solving.'} ],
};
// Supplied project summaries. Verify repository code before enabling detailed implementation claims.
export const projects: Project[] = [
 {title:'AI Agent Platform',description:'An interface concept for AI agent management, dashboard navigation, and conversational experiences.',tags:['React','TypeScript','Tailwind CSS'],theme:'agent',symbol:'✳',verified:false},
 {title:'Job Portal',description:'A responsive job discovery project centered on clear navigation and a streamlined search experience.',tags:['React','JavaScript','Tailwind CSS','Vite'],theme:'jobs',symbol:'⌘',verified:false},
 {title:'Food Delivery Website',description:'A food-ordering website exploring engaging food presentation and mobile-friendly layouts.',tags:['HTML','CSS','JavaScript'],theme:'food',symbol:'◒',verified:false},
 {title:'AI Image Generator',description:'An exploration of AI-powered image generation through a simple, approachable web interface.',tags:[],theme:'image',symbol:'✧',verified:false},
];
export const faqs = [
 ['What technologies do you primarily work with?','My frontend focus is React, Next.js, TypeScript, JavaScript, and Tailwind CSS, supported by HTML and CSS fundamentals. I also practice C++ and Data Structures & Algorithms.'],
 ['What kind of projects have you built?','My selected projects cover AI agent interfaces, job discovery, food delivery, and AI image generation. The summaries here describe their intended focus; repository links and screenshots will be added after verification.'],
 ['Are you open to frontend developer opportunities?',"I’m interested in opportunities where I can contribute, learn, and build meaningful digital experiences. Specific availability and working arrangements can be discussed directly."],
 ['Where can I see your code?','Visit my GitHub profile using the links throughout this portfolio. Individual project repositories will be linked when verified.'],
 ['How can I contact you?','You can reach me through my GitHub profile for now. A direct email address and LinkedIn profile will be added once confirmed.'],
];
