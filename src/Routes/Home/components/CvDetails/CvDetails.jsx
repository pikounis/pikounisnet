import React from 'react';
import "./CvDetails.css"
import { Button } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

const CvDetails = () => {
    const cvUrl = '/CV_Anastasios_Pikounis.pdf';

    return (
        <div className="cv-div">
            <Button
                variant="contained"
                color="primary"
                onClick={() => window.open(cvUrl, '_blank')}
                startIcon={<PictureAsPdfIcon />}
            >
                CV
            </Button>
        </div>

    );
};

export default CvDetails;
