import React from 'react';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
function Home( {setHomeClear, homeInfo}) {
    



    return (
        <Card className="ui-card home-card">
            <h1 className='ui-title'>{homeInfo.title}</h1>
            <p className="pre-line">{homeInfo.message}</p>
            <Button variant="contained" onClick={()=> {setHomeClear(true)}}>{homeInfo.buttonText}</Button>
        </Card>
    );
}

export default Home;