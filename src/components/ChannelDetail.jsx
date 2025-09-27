import React, { use } from 'react'
import { Box, Stack, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchFromAPI } from '../utils/fetchFromAPI';
import ChannelCard from './ChannelCard';
import Videos from './Videos';


const ChannelDetail = () => {
  const {id} = useParams();
  const [channelDetail, setChannelDetail] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(()=>{
      fetchFromAPI(`channels?part="snippet&id=${id}`)
       .then((data)=> setChannelDetail(data?.items[0]))
      fetchFromAPI(`search?channelId=${id}&part=snippet&order=date`)
       .then((data)=> setVideos(data?.items))
  },[id])

  console.log(channelDetail, videos)
  return (
    <Box minHeight="95vh">
      <Box>
        <div className="z-10 h-[300px] bg-[linear-gradient(90deg,rgba(206,0,184,1)_0%,rgba(87,199,133,1)_58%,rgba(206,3,184,1)_81%)]" />
        <ChannelCard  channelDetail={channelDetail} marginTop = '-110px'/>
      </Box>

      <Box display="flex" p='2'>

          <Box sx={{mr: {sm: '150px'}}}/>
          <Videos videos={videos}/>

      </Box>

    </Box>
      
  ) 
}

export default ChannelDetail
