import { BriefcaseBusiness, Clapperboard, FolderGit2 } from 'lucide-react';
import {
  SiFigma,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiPhp,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { FaCss3, FaJava } from 'react-icons/fa6';

const skillIcons = {
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: FaCss3, color: '#1572B6' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  tailwind: { Icon: SiTailwindcss, color: '#06B6D4' },
  java: { Icon: FaJava, color: '#ED8B00' },
  php: { Icon: SiPhp, color: '#777BB4' },
  react: { Icon: SiReact, color: '#61DAFB' },
  laravel: { Icon: SiLaravel, color: '#FF2D20' },
  python: { Icon: SiPython, color: '#3776AB' },
  animation: { Icon: Clapperboard, color: '#00DDF2' },
  uiux: { Icon: SiFigma, color: '#A259FF' },
  projects: { Icon: FolderGit2, color: '#8BEAF7' },
  software: { Icon: BriefcaseBusiness, color: '#9CB2BF' },
};

export default function SkillCard({ skill, index }) {
  const { Icon, color } = skillIcons[skill.id];
  const direction = index % 2 === 0 ? 'left' : 'right';

  return (
    <li className={`skill-item skill-item-${direction}`}>
      {index === 0 && (
        <div className="skill-anchor" aria-hidden="true">
          <span className="skill-anchor-pole" />
          <svg
            className="skill-anchor-chain"
            viewBox="0 0 24 32"
            focusable="false"
          >
            <ellipse cx="12" cy="4" rx="3.5" ry="5" transform="rotate(24 12 4)" />
            <ellipse cx="12" cy="11.5" rx="3.5" ry="5" transform="rotate(-24 12 11.5)" />
            <ellipse cx="12" cy="19" rx="3.5" ry="5" transform="rotate(24 12 19)" />
            <ellipse cx="12" cy="26.5" rx="3.5" ry="5" transform="rotate(-24 12 26.5)" />
          </svg>
        </div>
      )}
      <article className="project-card skill-card" style={{ '--skill-color': color }}>
        <div className="project-art skill-art">
          <Icon className="skill-logo" aria-hidden="true" />
          <span className="project-image-shade" aria-hidden="true" />
          <span className="project-cover-type">{skill.detail}</span>
        </div>
        <div className="project-meta skill-meta">
          <div>
            <h3 className="heading-hover skill-title">
              <span className="heading-hover-text">{skill.name}</span>
            </h3>
            <p>{skill.detail}</p>
          </div>
        </div>
      </article>
      <svg
        className={`skill-chain skill-chain-${direction === 'left' ? 'right' : 'left'}`}
        viewBox="0 0 100 54"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="8" cy="5" rx="6.5" ry="3.4" transform="rotate(28 8 5)" />
        <ellipse cx="22" cy="13" rx="6.5" ry="3.4" transform="rotate(-28 22 13)" />
        <ellipse cx="36" cy="21" rx="6.5" ry="3.4" transform="rotate(28 36 21)" />
        <ellipse cx="50" cy="29" rx="6.5" ry="3.4" transform="rotate(-28 50 29)" />
        <ellipse cx="64" cy="37" rx="6.5" ry="3.4" transform="rotate(28 64 37)" />
        <ellipse cx="78" cy="45" rx="6.5" ry="3.4" transform="rotate(-28 78 45)" />
        <ellipse cx="92" cy="53" rx="6.5" ry="3.4" transform="rotate(28 92 53)" />
      </svg>
    </li>
  );
}
