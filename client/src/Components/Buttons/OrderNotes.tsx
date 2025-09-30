import React from "react";
import { useNoteStore } from "../../store.ts";
import { ToggleButtonGroup, ToggleButton, Box, Typography } from "@mui/material";

export default function OrderNotes () {
    const orderNotesList = useNoteStore((state) => state.orderNotesList)
    const [alignment, setAlignment] = React.useState<string>("newest");

    const handleChange = (_event: React.MouseEvent<HTMLElement>, newAligment : string) => {
        setAlignment(newAligment);
        orderNotesList(newAligment as 'title' | 'newest' | 'oldest' | 'longest' | 'shortest');
    }

    return <Box>
        <Typography>
            Order by: 
        </Typography>
        <ToggleButtonGroup size="small" onChange={handleChange} value={alignment} exclusive> 
            <ToggleButton value="title"> Title </ToggleButton>
            <ToggleButton value="newest"> Newest </ToggleButton>
            <ToggleButton value="oldest"> Oldest </ToggleButton>
            <ToggleButton value="longest"> longest </ToggleButton>
            <ToggleButton value="shortest"> shortest </ToggleButton>
        </ToggleButtonGroup>
    </Box>;
}