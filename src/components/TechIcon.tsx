import {
  Bot,
  Box,
  Cpu,
  DatabaseZap,
  GitFork,
  Network,
  Webhook,
} from 'lucide-react';
import {
  siAmazons3,
  siCss3,
  siFastapi,
  siFramer,
  siGit,
  siGithub,
  siGooglegemini,
  siGreensock,
  siHtml5,
  siJavascript,
  siLangchain,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenai,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import { TechIconKey } from '../types/portfolio';

const BRAND_ICON_MAP: Partial<Record<TechIconKey, { icon: SimpleIcon; color?: string }>> = {
  python: { icon: siPython },
  javascript: { icon: siJavascript },
  typescript: { icon: siTypescript },
  react: { icon: siReact },
  nextjs: { icon: siNextdotjs, color: '#FFFFFF' },
  html5: { icon: siHtml5 },
  css3: { icon: siCss3 },
  tailwindcss: { icon: siTailwindcss },
  nodejs: { icon: siNodedotjs },
  fastapi: { icon: siFastapi },
  langchain: { icon: siLangchain, color: '#38BDF8' },
  openai: { icon: siOpenai, color: '#FFFFFF' },
  gemini: { icon: siGooglegemini },
  supabase: { icon: siSupabase },
  postgresql: { icon: siPostgresql },
  mysql: { icon: siMysql },
  awss3: { icon: siAmazons3 },
  git: { icon: siGit },
  github: { icon: siGithub, color: '#FFFFFF' },
  vite: { icon: siVite },
  threejs: { icon: siThreedotjs, color: '#FFFFFF' },
  gsap: { icon: siGreensock },
  framermotion: { icon: siFramer, color: '#60A5FA' },
};

interface TechIconProps {
  iconKey: TechIconKey;
  className?: string;
}

export function TechIcon({ iconKey, className = 'h-5 w-5' }: TechIconProps) {
  const brand = BRAND_ICON_MAP[iconKey];

  if (brand) {
    const fill = brand.color || `#${brand.icon.hex}`;
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        aria-label={brand.icon.title}
        className={className}
        fill={fill}
      >
        <path d={brand.icon.path} />
      </svg>
    );
  }

  switch (iconKey) {
    case 'restapi':
      return <Webhook className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'langgraph':
      return <GitFork className={`${className} text-cyan-300`} aria-hidden="true" />;
    case 'rag':
      return <DatabaseZap className={`${className} text-blue-400`} aria-hidden="true" />;
    case 'aiagents':
      return <Bot className={`${className} text-cyan-400`} aria-hidden="true" />;
    case 'multiagent':
      return <Network className={`${className} text-violet-400`} aria-hidden="true" />;
    case 'llmorchestration':
      return <Cpu className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'r3f':
      return <Box className={`${className} text-cyan-300`} aria-hidden="true" />;
    default:
      return <Cpu className={`${className} text-cyan-300`} aria-hidden="true" />;
  }
}
