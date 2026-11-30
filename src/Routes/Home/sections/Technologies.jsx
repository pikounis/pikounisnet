import { useState } from 'react';
import { Button, Card, Container, Flex, Grid, Section, Text } from '@radix-ui/themes';
import { ChevronDownIcon, ChevronUpIcon } from '@radix-ui/react-icons';
import SectionHeading from '../../../components/SectionHeading.jsx';
import { getTechLogo, getTechName } from '../../../lib/techLogos.js';

const technologies = [
    'React', 'Python', 'Java', 'JavaScript', 'TypeScript',
    'Haskell', 'C', 'Redux', 'HTML', 'CSS',
    'NodeJS', 'Spring', 'MySQL', 'PostgreSQL', 'MongoDB',
    'Firebase', 'AWS', 'Postman', 'GitHub', 'GoogleCloud',
    'Express', 'Mui', 'NextJS', 'Docker', 'Maven',
];

const INITIAL_COUNT = 10;

function Technologies() {
    const [expanded, setExpanded] = useState(false);
    const shown = expanded ? technologies : technologies.slice(0, INITIAL_COUNT);

    return (
        <Container size="4" px={{ initial: '4', sm: '6' }} id="technologies">
            <Section size="2">
                <SectionHeading
                    eyebrow="Technologies"
                    title="Technical fluency"
                    description="The engineering stack I've built with - useful for credible conversations with engineering teams."
                />
                <Grid columns={{ initial: '3', xs: '4', sm: '5' }} gap="3">
                    {shown.map((tech) => {
                        const logo = getTechLogo(tech);
                        return (
                            <Card key={tech} size="2" variant="surface">
                                <Flex direction="column" align="center" gap="2" py="1">
                                    {logo && <img src={logo} alt="" width="40" height="40" style={{ objectFit: 'contain' }} />}
                                    <Text size="2" weight="medium" align="center">
                                        {getTechName(tech)}
                                    </Text>
                                </Flex>
                            </Card>
                        );
                    })}
                </Grid>
                <Flex justify="center" mt="5">
                    <Button variant="soft" color="gray" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
                        {expanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
                        {expanded ? 'Show less' : `Show all ${technologies.length}`}
                    </Button>
                </Flex>
            </Section>
        </Container>
    );
}

export default Technologies;
