import { Typography, Paper, Container, Grid, Chip, Stack } from '@mui/material';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import GroupsIcon from '@mui/icons-material/Groups';
import InsightsIcon from '@mui/icons-material/Insights';
import BuildIcon from '@mui/icons-material/Build';
import './Skills.css';

const skillGroups = [
    {
        title: 'Product',
        icon: <LightbulbIcon color="primary" />,
        skills: ['Product Discovery', 'User Research', 'Requirements & User Stories', 'Roadmapping', 'Prioritisation', 'Accessibility', 'AI Products'],
    },
    {
        title: 'Delivery & Leadership',
        icon: <GroupsIcon color="primary" />,
        skills: ['Cross-Functional Leadership', 'Stakeholder Alignment', 'Agile / Scrum', 'Release Planning', 'Risk Management'],
    },
    {
        title: 'Data & Analytics',
        icon: <InsightsIcon color="primary" />,
        skills: ['Data-Driven Decisions', 'Churn & Retention Analysis', 'SQL', 'Power BI', 'Tableau', 'Grafana'],
    },
    {
        title: 'Tools',
        icon: <BuildIcon color="primary" />,
        skills: ['Jira', 'Confluence', 'Figma', 'Salesforce', 'Microsoft 365'],
    },
];

function Skills() {
    return (
        <div className="skills-root">
            <Container maxWidth="lg">
                <Typography variant="h4" className="skills-title">Skills</Typography>
                <Grid container spacing={3} className="skills-grid">
                    {skillGroups.map((group) => (
                        <Grid item xs={12} sm={6} key={group.title}>
                            <Paper elevation={3} className="skills-card">
                                <Stack direction="row" spacing={1} alignItems="center" className="skills-card-header">
                                    {group.icon}
                                    <Typography variant="h6">{group.title}</Typography>
                                </Stack>
                                <div className="skills-chips">
                                    {group.skills.map((skill) => (
                                        <Chip key={skill} label={skill} variant="outlined" />
                                    ))}
                                </div>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </div>
    );
}

export default Skills;
