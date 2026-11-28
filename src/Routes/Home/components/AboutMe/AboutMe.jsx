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
                            Software Engineer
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
                            Hello, I am a software engineer based in London. At 17 years old, I moved from Greece to the UK for my studies. I first attended the University of Bradford for my Foundation Studies, and then I completed my undergraduate degree in Computer Science at Royal Holloway, University of London. Recently, I started working as an software engineer at Sky while simultaneously staying updated with the latest technological advancements.
                        </Typography>
                        <br />
                        <Typography align="justify" variant="body1">
                            I am passionate about continuous learning, building software, investing, sailing, scuba diving and music. I&apos;m currently engaged in developing two applications using React, enhancing my understanding of algorithms, and preparing for the AWS certification exam.
                        </Typography>
                        <br />
                        <Typography align="justify" variant="body1">
                            In my leisure time, my activities vary by location; in the UK, I stay active with exercises, swimming, and cycling. Meanwhile, in Greece, you&apos;ll likely find me sailing, diving into the depths, or exploring the mountain trails.
                        </Typography>

                    </Grid>
                    {/*<Box sx={{ height: '100px', width: '100%' }}></Box>*/}
                </Grid>
            </Container>
        </div>
    );

}

export default AboutMe;
