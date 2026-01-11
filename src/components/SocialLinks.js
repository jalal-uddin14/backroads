import { socialLinks } from "../data";

const SocialLinks = ({parentClass, itemClass}) => {
    return (
        <ul class={parentClass}>
            { socialLinks.map((link) => {
                return (
                    <li key={link.id}>
                        <a 
                            href={link.href} 
                            target="_blank" 
                            class={itemClass}
                            rel="noreferrer"
                        >
                            <i class={link.icon}></i>
                        </a>
                    </li>
                );
            })}
        </ul>
    );
};

export default SocialLinks;