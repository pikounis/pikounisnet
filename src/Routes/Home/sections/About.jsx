import { Container, Flex, Section, Text } from '@radix-ui/themes';
import SectionHeading from '../../../components/SectionHeading.jsx';

function About() {
    return (
        <Container size="4" px={{ initial: '4', sm: '6' }} id="about">
            <Section size="2">
                <SectionHeading eyebrow="About me" title="From building products to shaping them" />
                <Flex direction="column" gap="4" style={{ maxWidth: 780 }}>
                    <Text as="p" size="4" style={{ lineHeight: 1.7 }}>
                        Hi, I&apos;m Anastasios, a software engineer moving into Product Management, based in London.
                        I&apos;m currently Feature Lead on Sky TV&apos;s Apps Marketplace, a platform serving over 11
                        million customers, where I sit between engineering and product to turn customer and business
                        needs into shipped features. My background in software engineering means I understand how
                        things get built, and I use that to make better trade-offs, spot delivery risks early and keep
                        teams aligned.
                    </Text>
                    <Text as="p" size="4" color="gray" style={{ lineHeight: 1.7 }}>
                        I enjoy finding problems worth solving and seeing them through to measurable outcomes. At Sky
                        I&apos;ve led a 7-person cross-functional team through a contract-critical Paramount+ change,
                        built an AI-powered churn tool that increased customer retention by 3%, and delivered voice
                        guidance for customers with accessibility needs, shaping requirements through in-person testing
                        with visually impaired users. I also spotted a gap in our office shuttle timetable and launched
                        a web app that&apos;s now used daily by 100+ colleagues.
                    </Text>
                    <Text as="p" size="4" color="gray" style={{ lineHeight: 1.7 }}>
                        Originally from Greece, I moved to the UK at 17 and studied Computer Science at Royal Holloway,
                        University of London. Outside work you&apos;ll usually find me in the water: I&apos;m a
                        certified open water sailor and scuba diver, and I spend my summers in Greece sailing and
                        diving.
                    </Text>
                </Flex>
            </Section>
        </Container>
    );
}

export default About;
