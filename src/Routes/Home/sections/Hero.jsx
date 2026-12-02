import { Badge, Button, Container, Flex, Grid, Heading, IconButton, Section, Text, Tooltip } from '@radix-ui/themes';
import { EnvelopeClosedIcon, FileTextIcon, GitHubLogoIcon, LinkedInLogoIcon, SewingPinFilledIcon } from '@radix-ui/react-icons';
import './Hero.css';

const CV_URL = '/CV_Anastasios_Pikounis.pdf';

function Hero() {
    return (
        <div className="hero">
            <Container size="4" px={{ initial: '4', sm: '6' }}>
                <Section size={{ initial: '2', md: '3' }}>
                    <Grid columns={{ initial: '1', md: '7fr 5fr' }} gap={{ initial: '7', md: '9' }} align="center">
                        <Flex direction="column" gap="5" align={{ initial: 'center', md: 'start' }} className="hero-text">
                            <Badge size="2" variant="surface" color="gray" radius="full">
                                <SewingPinFilledIcon /> London, UK
                            </Badge>

                            <Flex direction="column" gap="3">
                                <Heading as="h1" size={{ initial: '8', sm: '9' }} className="hero-name">
                                    Anastasios Pikounis
                                </Heading>
                                <Heading as="p" size={{ initial: '6', sm: '7' }} weight="medium" className="hero-role">
                                    Software Engineer &amp; Product Manager
                                </Heading>
                            </Flex>

                            <Text as="p" size={{ initial: '3', sm: '4' }} color="gray" className="hero-tagline">
                                I build software and shape products. As Feature Lead on Sky TV&apos;s Apps Marketplace, I work
                                across engineering and product to turn customer and business needs into shipped features
                                for 11M+ customers.
                            </Text>

                            <Flex gap="3" wrap="wrap" justify={{ initial: 'center', md: 'start' }} align="center">
                                <Button asChild size="3">
                                    <a href={CV_URL} target="_blank" rel="noopener noreferrer">
                                        <FileTextIcon /> View CV
                                    </a>
                                </Button>
                                <Button asChild size="3" variant="soft">
                                    <a href="#contact">
                                        <EnvelopeClosedIcon /> Get in touch
                                    </a>
                                </Button>
                                <Tooltip content="LinkedIn">
                                    <IconButton asChild size="3" variant="ghost" color="gray" highContrast>
                                        <a href="https://linkedin.com/in/pikounis" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                            <LinkedInLogoIcon width="20" height="20" />
                                        </a>
                                    </IconButton>
                                </Tooltip>
                                <Tooltip content="GitHub">
                                    <IconButton asChild size="3" variant="ghost" color="gray" highContrast>
                                        <a href="https://github.com/pikounis" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                            <GitHubLogoIcon width="20" height="20" />
                                        </a>
                                    </IconButton>
                                </Tooltip>
                            </Flex>
                        </Flex>

                        <Flex justify="center">
                            <div className="hero-photo-frame">
                                <img src="/photo.jpg" alt="Anastasios Pikounis" className="hero-photo" width="320" height="320" />
                            </div>
                        </Flex>
                    </Grid>
                </Section>
            </Container>
        </div>
    );
}

export default Hero;
