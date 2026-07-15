import { SocialLink as SocialLinkType } from '../../types';

interface SocialLinkProps {
  link: SocialLinkType;
}

export const SocialLink = ({ link }: SocialLinkProps) => {
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer"
       className={`flex items-center gap-4 p-4 bg-gray-800/30 rounded-xl transition-all hover:scale-105 ${link.color}`}>
      <i className={`${link.icon} text-3xl`}></i>
      <div>
        <p className="font-semibold">{link.platform}</p>
        <p className="text-sm text-gray-400">{link.username}</p>
      </div>
    </a>
  );
};