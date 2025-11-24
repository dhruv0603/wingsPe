import React from "react";
import { Box, Typography } from "@mui/material";
import { blue } from "@mui/material/colors";

const ServiceButton = ({ icon: IconComponent, title, subtitle, onClick }) => {
    return (
        <Box
            sx={{
                display:'flex',
                gap:3,
                padding:'0.6rem',
                alignItems:'center',
                marginTop:'8px',
                marginRight:'8px',
                '&:hover':{
                    cursor:'pointer',
                    border:'solid #77BBF7 1px',
                    borderRadius:'10px',
                    backgroundColor:"#E6F0FC",
                }
            }}
        >
            <Box component={IconComponent} sx={{
                color:'blue',
            }} >
            </Box>
            <Box>
                <Typography sx={{
                    fontSize:'1rem',
                    fontWeight:'400',
                }}>
                    {title}
                </Typography>
                <Typography sx={{
                    fontSize:'0.6rem'
                }} >
                    {subtitle}
                </Typography>
            </Box>
        </Box>
    );
};

export default ServiceButton;