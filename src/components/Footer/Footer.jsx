import { Container, Flex, IconButton, Link, Separator, Text, Tooltip } from '@radix-ui/themes';
import { ArrowUpIcon, GitHubLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons';
import './Footer.css';

function MusicIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
        </svg>
    );
}

const socials = [
    { href: 'https://linkedin.com/in/pikounis', label: 'LinkedIn', icon: <LinkedInLogoIcon width="18" height="18" /> },
    { href: 'https://github.com/pikounis', label: 'GitHub', icon: <GitHubLogoIcon width="18" height="18" /> },
    { href: 'https://open.spotify.com/user/sosat2', label: 'Spotify', icon: <MusicIcon /> },
];

function Footer() {
    return (
        <footer>
            <Separator size="4" />
            <Container size="4" px={{ initial: '4', sm: '6' }} py="6">
                <Flex direction={{ initial: 'column', sm: 'row' }} align="center" justify="between" gap="4">
                    <Flex direction="column" align={{ initial: 'center', sm: 'start' }} gap="1">
                        <div className="footer-signature" role="img" aria-label="Anastasios Pikounis signature" />
                        <Text size="2" color="gray">
                            © {new Date().getFullYear()}{' '}
                            <Link href="https://apikounis.com/" color="gray" highContrast>
                                Anastasios Pikounis
                            </Link>
                        </Text>
                    </Flex>

                    <Flex align="center" gap="2">
                        {socials.map(({ href, label, icon }) => (
                            <Tooltip key={label} content={label}>
                                <IconButton asChild variant="soft" color="gray" size="3" radius="full">
                                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                                        {icon}
                                    </a>
                                </IconButton>
                            </Tooltip>
                        ))}
                        <Tooltip content="Back to top">
                            <IconButton
                                variant="soft"
                                size="3"
                                radius="full"
                                onClick={() => window.scrollTo({ top: 0 })}
                                aria-label="Back to top"
                            >
                                <ArrowUpIcon width="18" height="18" />
                            </IconButton>
                        </Tooltip>
                    </Flex>
                </Flex>
            </Container>
        </footer>
    );
}

export default Footer;
