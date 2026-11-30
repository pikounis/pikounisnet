import { Badge, Card, Container, Flex, Grid, Heading, Section } from '@radix-ui/themes';
import { BarChartIcon, LightningBoltIcon, MixerHorizontalIcon, PersonIcon } from '@radix-ui/react-icons';
import SectionHeading from '../../../components/SectionHeading.jsx';

const skillGroups = [
    {
        title: 'Product',
        icon: LightningBoltIcon,
        skills: ['Product Discovery', 'User Research', 'Requirements & User Stories', 'Roadmapping', 'Prioritisation', 'Accessibility', 'AI Products'],
    },
    {
        title: 'Delivery & Leadership',
        icon: PersonIcon,
        skills: ['Cross-Functional Leadership', 'Stakeholder Alignment', 'Agile / Scrum', 'Release Planning', 'Risk Management'],
    },
    {
        title: 'Data & Analytics',
        icon: BarChartIcon,
        skills: ['Data-Driven Decisions', 'Churn & Retention Analysis', 'SQL', 'Power BI', 'Tableau', 'Grafana'],
    },
    {
        title: 'Tools',
        icon: MixerHorizontalIcon,
        skills: ['Jira', 'Confluence', 'Figma', 'Salesforce', 'Microsoft 365'],
    },
];

function Skills() {
    return (
        <Container size="4" px={{ initial: '4', sm: '6' }} id="skills">
            <Section size="2">
                <SectionHeading eyebrow="Skills" title="What I bring to a product team" />
                <Grid columns={{ initial: '1', sm: '2' }} gap="4">
                    {skillGroups.map(({ title, icon: Icon, skills }) => (
                        <Card key={title} size="3">
                            <Flex direction="column" gap="4">
                                <Flex align="center" gap="3">
                                    <Flex align="center" justify="center" className="logo-tile" width="36px" height="36px">
                                        <Icon width="18" height="18" color="var(--accent-11)" />
                                    </Flex>
                                    <Heading as="h3" size="4">
                                        {title}
                                    </Heading>
                                </Flex>
                                <Flex gap="2" wrap="wrap">
                                    {skills.map((skill) => (
                                        <Badge key={skill} size="2" variant="soft" color="gray" highContrast>
                                            {skill}
                                        </Badge>
                                    ))}
                                </Flex>
                            </Flex>
                        </Card>
                    ))}
                </Grid>
            </Section>
        </Container>
    );
}

export default Skills;
