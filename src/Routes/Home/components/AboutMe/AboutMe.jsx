import React from "react";
import './AboutMe.css';
import {Container, Grid, Typography, Box, Button} from "@mui/material";
import VerifiedIcon from '@mui/icons-material/Verified';
import { blue } from '@mui/material/colors';
import Photo from "../Photo/Photo.jsx";

function AboutMe() {
    return (
        <div>
            <Container>
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={6} container justifyContent="center" alignItems="center">
                        <Photo />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography variant="h2" className="aboutme-title" >Anastasios Pikounis</Typography>
                        <Typography variant="body1"className="aboutme-title" >
                            Product Manager
                        </Typography>
                    </Grid>
                    {/*<Grid item xs={12} md={6}>*/}
                    {/*    <Box>*/}
                    {/*        /!* Name and Verified Icon on the same line *!/*/}
                    {/*        <Box display="flex" alignItems="center">*/}
                    {/*            <Typography variant="h2" className="aboutme-title" sx={{ marginRight: 1 }}>*/}
                    {/*                Anastasios Pikounis*/}
                    {/*            </Typography>*/}
                    {/*            <VerifiedIcon sx={{ color: blue[500], fontSize: '1.5rem' }} />*/}
                    {/*        </Box>*/}

                    {/*        /!* Job Title below Name and Icon *!/*/}
                    {/*        <Typography variant="body1" className="aboutme-title">*/}
                    {/*            Software Engineer*/}
                    {/*        </Typography>*/}
                    {/*    </Box>*/}
                    {/*</Grid>*/}
                    <Box sx={{ height: '50px', width: '100%' }}></Box>
                    <Grid item xs={12} md={12} className="last-grid-item">
                        <Typography align="justify" variant="body1">
                            Hi, I&apos;m Anastasios, a software engineer moving into Product Management, based in London. I&apos;m currently Feature Lead on Sky TV&apos;s Apps Marketplace, a platform serving over 11 million customers, where I sit between engineering and product to turn customer and business needs into shipped features. My background in software engineering means I understand how things get built, and I use that to make better trade-offs, spot delivery risks early and keep teams aligned.
                        </Typography>
                        <br />
                        <Typography align="justify" variant="body1">
                            I enjoy finding problems worth solving and seeing them through to measurable outcomes. At Sky I&apos;ve led a 7-person cross-functional team through a contract-critical Paramount+ change, built an AI-powered churn tool that increased customer retention by 3%, and delivered voice guidance for customers with accessibility needs, shaping requirements through in-person testing with visually impaired users. I also spotted a gap in our office shuttle timetable and launched a web app that&apos;s now used daily by 100+ colleagues.
                        </Typography>
                        <br />
                        <Typography align="justify" variant="body1">
                            Originally from Greece, I moved to the UK at 17 and studied Computer Science at Royal Holloway, University of London. Outside work you&apos;ll usually find me in the water: I&apos;m a certified open water sailor and scuba diver, and I spend my summers in Greece sailing and diving.
                        </Typography>

                    </Grid>
                    {/*<Box sx={{ height: '100px', width: '100%' }}></Box>*/}
                </Grid>
            </Container>
        </div>
    );

}

export default AboutMe;
