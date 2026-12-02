import { Badge, Button, Card, Container, Flex, Grid, Heading, Inset, Section, Text, Tooltip } from '@radix-ui/themes';
import { ExternalLinkIcon, GitHubLogoIcon } from '@radix-ui/react-icons';
import SectionHeading from '../../components/SectionHeading.jsx';
import { getTechLogo, getTechName } from '../../lib/techLogos.js';
import projects from '../../data/projects.json';
import './Projects.css';

function TechList({ technologies }) {
    return (
        <Flex gap="2" wrap="wrap" align="center">
            {technologies.map((tech) => {
                const logo = getTechLogo(tech);
                const name = getTechName(tech);
                return logo ? (
                    <Tooltip key={tech} content={name}>
                        <img src={logo} alt={name} width="24" height="24" className="project-tech" tabIndex={0} />
                    </Tooltip>
                ) : (
                    <Badge key={tech} variant="soft" color="gray">
                        {name}
                    </Badge>
                );
            })}
        </Flex>
    );
}

function ProjectCard({ project }) {
    const { title, description, image, imageFit, technologies = [], websiteUrl, githubUrl } = project;

    return (
        <Card size="2" className="project-card">
            <Inset clip="padding-box" side="top" pb="current">
                <img src={image} alt="" className={`project-image${imageFit === 'contain' ? ' project-image--contain' : ''}`} loading="lazy" />
            </Inset>
            <Flex direction="column" gap="3" flexGrow="1">
                <Heading as="h2" size="4">
                    {title}
                </Heading>
                <Text as="p" size="2" color="gray" style={{ flexGrow: 1 }}>
                    {description.trim()}
                </Text>
                <TechList technologies={technologies} />
                {(websiteUrl || githubUrl) && (
                    <Flex gap="2" mt="1">
                        {websiteUrl && (
                            <Button asChild size="2" variant="soft">
                                <a href={websiteUrl} target="_blank" rel="noopener noreferrer">
                                    <ExternalLinkIcon /> Visit
                                </a>
                            </Button>
                        )}
                        {githubUrl && (
                            <Button asChild size="2" variant="soft" color="gray" highContrast>
                                <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                                    <GitHubLogoIcon /> Code
                                </a>
                            </Button>
                        )}
                    </Flex>
                )}
            </Flex>
        </Card>
    );
}

function Projects() {
    return (
        <Container size="4" px={{ initial: '4', sm: '6' }}>
            <Section size={{ initial: '2', md: '3' }}>
                <SectionHeading
                    as="h1"
                    eyebrow="Projects"
                    title="Things I've built"
                    description="Side projects and tools - each one started with a real problem, for me, my colleagues or people I know."
                />
                <Grid columns={{ initial: '1', sm: '2', md: '3' }} gap="5">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </Grid>
            </Section>
        </Container>
    );
}

export default Projects;
