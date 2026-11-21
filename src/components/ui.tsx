import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import type { ReactNode } from 'react';
import {  Code2,  Mail, Download, ExternalLink } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
export function SectionHeading({eyebrow,title,children}:{eyebrow:string;title:string;children?:ReactNode}) {return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{children && <p className="section-description">{children}</p>}</div>}
export function External({href,children,className='',label}:{href:string;children:ReactNode;className?:string;label?:string}){return <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}<span className="sr-only"> (opens in a new tab)</span></a>}
export function Resume({label='Download Resume'}:{label?:string}) {return portfolio.resume ? <a className="button secondary" href={portfolio.resume} download><Download size={16}/>{label}</a> : null}
export function Socials({full=false}:{full?:boolean}){return <div className={full?'socials full':'socials'}><External href={portfolio.github} label="Akanksha on GitHub"><Github size={19}/>{full&&'GitHub'}</External>{portfolio.linkedin&&<External href={portfolio.linkedin} label="Akanksha on LinkedIn"><Linkedin size={19}/>{full&&'LinkedIn'}</External>}<External href={portfolio.leetcode} label="Akanksha on LeetCode"><Code2 size={19}/>{full&&'LeetCode'}</External>{portfolio.email&&<a href={`mailto:${portfolio.email}`}><Mail size={19}/>{full&&'Email'}</a>}</div>}
export { ExternalLink };
