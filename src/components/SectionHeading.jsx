import { Flex, Heading, Text } from '@radix-ui/themes';

/** Consistent section title: small accent eyebrow, large heading, optional description. */
function SectionHeading({ eyebrow, title, description, align = 'left', as = 'h2' }) {
    return (
        <Flex direction="column" gap="2" mb="6" align={align === 'center' ? 'center' : 'start'}>
            {eyebrow && (
                <Text size="2" weight="bold" color="indigo" className="section-eyebrow">
                    {eyebrow}
                </Text>
            )}
            <Heading as={as} size={{ initial: '7', sm: '8' }} align={align}>
                {title}
            </Heading>
            {description && (
                <Text as="p" size="3" color="gray" align={align} style={{ maxWidth: 640 }}>
                    {description}
                </Text>
            )}
        </Flex>
    );
}

export default SectionHeading;
