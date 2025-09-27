import { Stack, Box } from '@mui/material'
import React from 'react'
import VideoCard from './VideoCard'
import ChannelCard from './ChannelCard'

const Videos = ({videos, direction}) => {
  if(!videos?.length) return 'Loading...';

  return (
    <Stack direction={ direction || 'row'} flexWrap = 'wrap' gap={2} justifyContent='start'>
      {videos.map((item,i)=>(
        <Box key={i}>
          {item.id.videoId && <VideoCard video={item}/> }
          {item.id.channelId && <ChannelCard channelDetail={item}/> }
        </Box>
      ) )}
    </Stack>
  )
}

export default Videos
