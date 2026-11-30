import { Card, Container, Flex, Grid, Section, Text } from '@radix-ui/themes';
import SectionHeading from '../../../components/SectionHeading.jsx';
import certifications from '../../../data/certifications.json';

function Certifications() {
    return (
        <Container size="4" px={{ initial: '4', sm: '6' }} id="certifications">
            <Section size="2">
                <SectionHeading eyebrow="Certifications" title="Always learning" />
                <Grid columns={{ initial: '2', sm: '3', md: '6' }} gap="4">
                    {certifications.map(({ name, link }) => (
                        <Card key={name} size="2">
                            <Flex direction="column" align="center" gap="3">
                                <Flex className="logo-tile" align="center" justify="center" width="100%" height="104px" p="3">
                                    <img src={link} alt="" height="80" style={{ height: 80, width: 'auto', maxWidth: '100%', objectFit: 'contain' }} />
                                </Flex>
                                <Text size="2" weight="medium" align="center">
                                    {name}
                                </Text>
                            </Flex>
                        </Card>
                    ))}
                </Grid>
            </Section>
        </Container>
    );
}

export default Certifications;
