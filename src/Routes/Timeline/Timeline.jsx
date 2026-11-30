import { Badge, Box, Card, Container, Flex, Heading, Link, Section, Text } from '@radix-ui/themes';
import { ExternalLinkIcon } from '@radix-ui/react-icons';
import SectionHeading from '../../components/SectionHeading.jsx';
import timeline from '../../data/timeline.json';
import './Timeline.css';

function TimelineItem({ item }) {
    return (
        <li className="timeline-item">
            <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="timeline-logo"
                aria-label={`${item.subtitle} website`}
            >
                <img src={item.icon} alt="" width="48" height="48" />
            </a>
            <Card size={{ initial: '2', sm: '3' }} className="timeline-card">
                <Flex direction="column" gap="2">
                    <Flex justify="between" align="start" gap="3" wrap="wrap">
                        <Box>
                            <Heading as="h3" size="4">
                                {item.title}
                            </Heading>
                            <Link href={item.website} target="_blank" rel="noopener noreferrer" size="2" weight="medium">
                                {item.subtitle} <ExternalLinkIcon style={{ verticalAlign: 'middle' }} />
                            </Link>
                        </Box>
                        <Badge size="2" variant="soft" color="gray">
                            {item.date}
                        </Badge>
                    </Flex>
                    <Text as="p" size="3" color="gray" style={{ lineHeight: 1.65 }}>
                        {item.description}
                    </Text>
                </Flex>
            </Card>
        </li>
    );
}

function TimelineSection({ title, items }) {
    return (
        <Box mb="8">
            <Heading as="h2" size="6" mb="5">
                {title}
            </Heading>
            <ol className="timeline">
                {items.map((item) => (
                    <TimelineItem key={item.id} item={item} />
                ))}
            </ol>
        </Box>
    );
}

function Timeline() {
    const work = timeline.filter((item) => item.type === 'work');
    const education = timeline.filter((item) => item.type === 'education');

    return (
        <Container size="3" px={{ initial: '4', sm: '6' }}>
            <Section size={{ initial: '2', md: '3' }}>
                <SectionHeading
                    as="h1"
                    eyebrow="Timeline"
                    title="Experience & education"
                    description="From engineering internships to leading features on a platform used by 11M+ customers."
                />
                <TimelineSection title="Experience" items={work} />
                <TimelineSection title="Education" items={education} />
            </Section>
        </Container>
    );
}

export default Timeline;
