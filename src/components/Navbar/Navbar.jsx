import { NavLink, useLocation } from 'react-router-dom';
import { Box, Button, Container, DropdownMenu, Flex, IconButton, Tooltip } from '@radix-ui/themes';
import { HamburgerMenuIcon, MoonIcon, SunIcon } from '@radix-ui/react-icons';
import './Navbar.css';

const links = [
    { to: '/', label: 'Home' },
    { to: '/timeline', label: 'Timeline' },
    { to: '/projects', label: 'Projects' },
];

function Navbar({ appearance, onToggleAppearance }) {
    const { pathname } = useLocation();
    const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));
    const themeLabel = appearance === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

    return (
        <header className="navbar">
            <Container size="4" px={{ initial: '4', sm: '6' }}>
                <Flex align="center" justify="between" height="64px">
                    <NavLink to="/" className="navbar-logo" aria-label="Anastasios Pikounis - home" />

                    <Flex gap="1" display={{ initial: 'none', sm: 'flex' }} asChild>
                        <nav aria-label="Main">
                            {links.map(({ to, label }) => (
                                <Button
                                    key={to}
                                    asChild
                                    size="2"
                                    variant={isActive(to) ? 'soft' : 'ghost'}
                                    color={isActive(to) ? 'indigo' : 'gray'}
                                    highContrast={!isActive(to)}
                                    className="navbar-link"
                                >
                                    <NavLink to={to}>{label}</NavLink>
                                </Button>
                            ))}
                        </nav>
                    </Flex>

                    <Flex align="center" gap="3">
                        <Tooltip content={themeLabel}>
                            <IconButton variant="ghost" color="gray" highContrast onClick={onToggleAppearance} aria-label={themeLabel}>
                                {appearance === 'dark' ? <SunIcon width="18" height="18" /> : <MoonIcon width="18" height="18" />}
                            </IconButton>
                        </Tooltip>

                        <Box display={{ initial: 'block', sm: 'none' }}>
                            <DropdownMenu.Root>
                                <DropdownMenu.Trigger>
                                    <IconButton variant="soft" color="gray" aria-label="Open menu">
                                        <HamburgerMenuIcon width="18" height="18" />
                                    </IconButton>
                                </DropdownMenu.Trigger>
                                <DropdownMenu.Content align="end">
                                    {links.map(({ to, label }) => (
                                        <DropdownMenu.Item key={to} asChild>
                                            <NavLink to={to}>{label}</NavLink>
                                        </DropdownMenu.Item>
                                    ))}
                                </DropdownMenu.Content>
                            </DropdownMenu.Root>
                        </Box>
                    </Flex>
                </Flex>
            </Container>
        </header>
    );
}

export default Navbar;
