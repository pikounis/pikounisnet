import { Card, Container, Flex, Grid, Heading, Section, Text } from '@radix-ui/themes';
import SectionHeading from '../../../components/SectionHeading.jsx';

const highlights = [
    { value: '11M+', label: 'customers on the Sky platform where I lead features' },
    { value: '+3%', label: 'customer retention from an AI churn-prediction tool I built' },
    { value: '100+', label: 'daily users of an internal app I identified and launched' },
    { value: '7', label: 'person cross-functional team led on a contract-critical launch' },
];

function Highlights() {
    return (
        <Container size="4" px={{ initial: '4', sm: '6' }}>
            <Section size="2" pt="0">
                <SectionHeading eyebrow="Impact" title="Outcomes, not just output" />
                <Grid columns={{ initial: '1', xs: '2', md: '4' }} gap="4">
                    {highlights.map(({ value, label }) => (
                        <Card key={value} size="3" variant="surface">
                            <Flex direction="column" gap="2">
                                <Heading as="p" size="8" color="indigo">
                                    {value}
                                </Heading>
                                <Text as="p" size="2" color="gray">
                                    {label}
                                </Text>
                            </Flex>
                        </Card>
                    ))}
                </Grid>
            </Section>
        </Container>
    );
}

export default Highlights;
