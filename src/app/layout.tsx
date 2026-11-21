import type {Metadata,Viewport} from 'next';
import {Manrope} from 'next/font/google';
import {portfolio} from '@/data/portfolio';
import './globals.css';
const manrope=Manrope({subsets:['latin'],display:'swap',variable:'--font-manrope'});
const title='Akanksha Sharma | Frontend Developer Portfolio';
const description='Explore the portfolio of Akanksha Sharma, a frontend developer building responsive web applications with React, Next.js, TypeScript, and modern frontend technologies.';
export const metadata:Metadata={title,description,...(portfolio.siteUrl?{metadataBase:new URL(portfolio.siteUrl),alternates:{canonical:'/'}}:{}),openGraph:{title,description,type:'website',locale:'en_US',...(portfolio.siteUrl?{url:portfolio.siteUrl}:{})},twitter:{card:'summary',title,description},robots:{index:true,follow:true},icons:{icon:'/icon.svg'}};
export const viewport:Viewport={themeColor:'#020617'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={manrope.variable}><body>{children}</body></html>}
