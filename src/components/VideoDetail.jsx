import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchFromAPI } from '../utils/fetchFromAPI';
import { Typography, Box, Stack } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import Videos from './Videos';

const VideoDetail = () => {
  const [VideoDetail, setVideoDetail] = useState(null);
  const [videos, setVideos] = useState([]);
  const {id} = useParams();
  console.log(id);

 useEffect(()=>{
    
    fetchFromAPI(`videos?part=snippet,statistics&id=${id}`)
      .then((data)=> setVideoDetail(data.items[0]))

    fetchFromAPI(`search?part=snippet&relatedToVideoId=${id}&type=video`)
      .then((data)=> setVideos(data.items))
 },[id])

 if(!VideoDetail?.snippet) return (<p>Loading...</p>)

 const {snippet: {title, channelId, channelTitle} , statistics: {viewCount, likeCount}} = VideoDetail;


  return (
    <Box minHeight="95vh">
      <Stack direction={{xs: 'column', md: 'row'}}>

        <Box flex={1}>

          <Box sx={{width: '100%', position: 'sticky', top: '86px'}}>

            <iframe className='react-player' src={`https://www.youtube.com/embed/${id}`}
              title="YouTube video player" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
           
            <Typography variant='h5' fontWeight='bold' p={2} color='#fff'> {title} </Typography>

                <Stack direction= 'row' justifyContent='space-between' sx={{color: '#fff'}} py={1} px={2}>

                      <Link to= {`/channel/${channelId}`}>
                        <Typography variant={{sm: 'subtitle1', md: 'h6'}} color='#fff'>
                          {channelTitle} <CheckCircle sx={{fontSize: '12px', color: 'gray', ml: '5px'}}/>
                        </Typography>
                      </Link>

                      <Stack direction='row' gap='20px' alignItems='center'>

                          <Typography variant='body1' sx={{opacity: 0.7}}>
                            {parseInt(likeCount).toLocaleString()} likes
                          </Typography>
    
                          <Typography variant='body1' sx={{opacity: 0.7}}>
                            {parseInt(viewCount).toLocaleString()} views
                          </Typography>

                      </Stack>

                </Stack>
          </Box>
          
        </Box>

        <Box  px={2} py={{md: 1, xs: 5}} justifyContent='center' alignItems='center'>
          <Videos videos={videos} direction= 'column' />
        </Box>

      </Stack>                  
    </Box>
  )
}

export default VideoDetail
