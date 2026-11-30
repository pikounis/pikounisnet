import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Button, Callout, Card, Container, Flex, Grid, Link, Section, Text, TextArea, TextField } from '@radix-ui/themes';
import { CheckCircledIcon, ExclamationTriangleIcon, LinkedInLogoIcon, PaperPlaneIcon } from '@radix-ui/react-icons';
import SectionHeading from '../../../components/SectionHeading.jsx';

function Field({ label, error, children }) {
    return (
        <Flex direction="column" gap="1" asChild>
            <label>
                <Text size="2" weight="medium">
                    {label}
                </Text>
                {children}
                {error && (
                    <Text size="1" color="red" role="alert">
                        {error}
                    </Text>
                )}
            </label>
        </Flex>
    );
}

function ContactForm() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm({ mode: 'onBlur' });
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [status, setStatus] = useState({ state: 'idle', message: '' });

    const onSubmit = async (data) => {
        if (!executeRecaptcha) {
            setStatus({ state: 'error', message: 'The spam check has not loaded yet. Please try again in a moment.' });
            return;
        }

        setStatus({ state: 'sending', message: '' });
        try {
            const recaptchaToken = await executeRecaptcha('contact_form');
            const response = await fetch('/api/submit-form', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...data, recaptchaToken }),
            });
            if (!response.ok) throw new Error(await response.text());

            reset();
            setStatus({ state: 'success', message: "Thanks for your message - I'll get back to you soon." });
        } catch (error) {
            console.error('Contact form error:', error);
            setStatus({ state: 'error', message: 'Sorry, your message could not be sent. Please try again, or reach me on LinkedIn.' });
        }
    };

    return (
        <Card size={{ initial: '3', sm: '4' }}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Flex direction="column" gap="4">
                    <Grid columns={{ initial: '1', sm: '2' }} gap="4">
                        <Field label="Name" error={errors.name?.message}>
                            <TextField.Root
                                size="3"
                                autoComplete="name"
                                color={errors.name ? 'red' : undefined}
                                {...register('name', { required: 'Please enter your name' })}
                            />
                        </Field>
                        <Field label="Email" error={errors.email?.message}>
                            <TextField.Root
                                size="3"
                                type="email"
                                autoComplete="email"
                                color={errors.email ? 'red' : undefined}
                                {...register('email', {
                                    required: 'Please enter your email',
                                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address' },
                                })}
                            />
                        </Field>
                    </Grid>
                    <Field label="Subject" error={errors.subject?.message}>
                        <TextField.Root
                            size="3"
                            color={errors.subject ? 'red' : undefined}
                            {...register('subject', { required: 'Please add a subject' })}
                        />
                    </Field>
                    <Field label="Message" error={errors.message?.message}>
                        <TextArea
                            size="3"
                            rows={6}
                            resize="vertical"
                            color={errors.message ? 'red' : undefined}
                            {...register('message', {
                                required: 'Please write a message',
                                minLength: { value: 30, message: 'Please write at least 30 characters' },
                            })}
                        />
                    </Field>

                    {(status.state === 'success' || status.state === 'error') && (
                        <Callout.Root color={status.state === 'success' ? 'green' : 'red'} role="status">
                            <Callout.Icon>
                                {status.state === 'success' ? <CheckCircledIcon /> : <ExclamationTriangleIcon />}
                            </Callout.Icon>
                            <Callout.Text>{status.message}</Callout.Text>
                        </Callout.Root>
                    )}

                    <Button type="submit" size="3" loading={status.state === 'sending'}>
                        <PaperPlaneIcon /> Send message
                    </Button>

                    <Text size="1" color="gray" align="center">
                        This site is protected by reCAPTCHA and the Google{' '}
                        <Link href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                            Privacy Policy
                        </Link>{' '}
                        and{' '}
                        <Link href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
                            Terms of Service
                        </Link>{' '}
                        apply.
                    </Text>
                </Flex>
            </form>
        </Card>
    );
}

function Contact() {
    return (
        <Container size="4" px={{ initial: '4', sm: '6' }} id="contact">
            <Section size="3">
                <Grid columns={{ initial: '1', md: '5fr 7fr' }} gap={{ initial: '6', md: '9' }}>
                    <Flex direction="column">
                        <SectionHeading
                            eyebrow="Contact"
                            title="Let's talk"
                            description="Hiring for a product role, or want to chat about product, engineering or accessibility? Send me a message and I'll get back to you."
                        />
                        <Flex>
                            <Button asChild variant="soft" color="gray" highContrast size="3">
                                <a href="https://linkedin.com/in/pikounis" target="_blank" rel="noopener noreferrer">
                                    <LinkedInLogoIcon /> Connect on LinkedIn
                                </a>
                            </Button>
                        </Flex>
                    </Flex>
                    <GoogleReCaptchaProvider reCaptchaKey={import.meta.env.VITE_RECAPTCHA_KEY}>
                        <ContactForm />
                    </GoogleReCaptchaProvider>
                </Grid>
            </Section>
        </Container>
    );
}

export default Contact;
