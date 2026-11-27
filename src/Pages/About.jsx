import React, {useState,useEffect} from 'react'
import {Box,Container,Typography,Grid,Card,Button,Avatar,Rating,IconButton} from '@mui/material'
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import DevicesOutlinedIcon from '@mui/icons-material/DevicesOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import FormatQuoteIcon from '@mui/icons-material/FormatQuote'
import PauseIcon from '@mui/icons-material/Pause'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import {useNavigate} from 'react-router-dom'
import About1 from '../assets/Images/About1.png'
import About2 from '../assets/Images/About2.png'
import About3 from '../assets/Images/About3.png'

const images = [About1,About2,About3]

const values = [
  {icon:<VerifiedOutlinedIcon/>,title:'Quality First',description:'We believe great shopping begins with thoughtful product selection.'},
  {icon:<FavoriteBorderIcon/>,title:'Customer Focus',description:'Our design puts simplicity, comfort, and convenience first.'},
  {icon:<DevicesOutlinedIcon/>,title:'Modern Technology',description:'Discover technology and accessories designed for everyday life.'}
]

const goals = [
  {number:'01',icon:<RocketLaunchOutlinedIcon/>,title:'Our Mission',description:'To create a simple, enjoyable, and inspiring shopping experience where people can discover products that complement their everyday lives.'},
  {number:'02',icon:<VisibilityOutlinedIcon/>,title:'Our Vision',description:'To build a modern shopping destination where technology, quality, and thoughtful design come together in one place.'}
]

const reviews = [
  {id:1,name:'Arman NV',rating:5,review:'Beautiful design and a really smooth browsing experience.'},
  {id:2,name:'Adheet Rao',rating:5,review:'The product collection looks fantastic. Everything is easy to explore.'},
  {id:3,name:'Karthik V',rating:4,review:'Clean layout, great product presentation, and easy navigation.'}
]

export default function About() {
  const navigate = useNavigate()
  const [currentImage,setCurrentImage] = useState(0)
  const [isPlaying,setIsPlaying] = useState(true)

  useEffect(()=>{
    if(!isPlaying) return
    const interval = setInterval(()=>{
      setCurrentImage((prev)=>(prev+1)%images.length)
    },3500)
    return ()=>clearInterval(interval)
  },[isPlaying])

  const handleNext = ()=>{
    setCurrentImage((prev)=>(prev+1)%images.length)
  }

  const handlePrevious = ()=>{
    setCurrentImage((prev)=>(prev-1+images.length)%images.length)
  }

  const heading = {color:'#14213D',fontWeight:700,mb:2}
  const description = {color:'#64748B',lineHeight:1.9}
  const subtitle = {color:'#B77910',fontWeight:700,fontSize:'0.75rem',letterSpacing:3,mb:2}
  const goldButton = {backgroundColor:'#FCA311',color:'#14213D',fontWeight:700,textTransform:'none',borderRadius:2,px:4,py:1.5,boxShadow:'none','&:hover':{backgroundColor:'#FFB733'}}
  const iconStyle = {width:60,height:60,backgroundColor:'#FFF3DB',color:'#B77910',borderRadius:2,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}
  const arrowStyle = {position:'absolute',top:'50%',transform:'translateY(-50%)',backgroundColor:'rgba(255,255,255,0.9)',color:'#14213D','&:hover':{backgroundColor:'#FCA311'}}

  return (
    <Box sx={{backgroundColor:'#FFFFFF',overflowX:'hidden'}}>
      <Box sx={{backgroundColor:'#14213D',color:'white',py:{xs:6,md:9}}}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{xs:12,md:6}}>
              <Typography sx={{...subtitle,color:'#FCA311'}}>THE STORY BEHIND SLOANE & CO.</Typography>
              <Typography sx={{fontSize:{xs:'2.8rem',md:'4rem'},fontWeight:800,lineHeight:1.15,mb:3}}>
                More Than Just
                <Box component="span" sx={{display:'block',color:'#FCA311'}}>Shopping.</Box>
              </Typography>
              <Typography sx={{color:'#CBD5E1',lineHeight:1.9,fontSize:'1.05rem',maxWidth:460,mb:4}}>
                We bring together modern technology, thoughtful design, and everyday essentials to make your shopping experience a little more extraordinary.
              </Typography>
              <Button variant="contained" endIcon={<ArrowForwardIcon/>} onClick={()=>navigate('/#products')} sx={goldButton}>Discover Our Collection</Button>
            </Grid>

            <Grid size={{xs:12,md:6}}>
              <Box sx={{position:'relative',height:{xs:280,sm:350,md:400},borderRadius:4,overflow:'hidden'}}>
                {images.map((image,index)=>(
                  <Box key={index} component="img" src={image} alt={`Collection ${index+1}`} aria-hidden={currentImage!==index} sx={{position:'absolute',top:0,left:0,width:'100%',height:'100%',objectFit:'cover',opacity:currentImage===index?1:0,transition:'opacity 0.8s ease'}}/>
                ))}
                <IconButton aria-label="Previous image" onClick={handlePrevious} sx={{...arrowStyle,left:15}}>
                  <ArrowBackIosNewIcon fontSize="small"/>
                </IconButton>
                <IconButton aria-label="Next image" onClick={handleNext} sx={{...arrowStyle,right:15}}>
                  <ArrowForwardIosIcon fontSize="small"/>
                </IconButton>
                <Box sx={{position:'absolute',top:15,right:15,backgroundColor:'rgba(20,33,61,0.8)',borderRadius:2,px:1.5,py:0.5}}>
                  <Typography sx={{fontSize:'0.8rem'}}>0{currentImage+1} / 0{images.length}</Typography>
                </Box>
                <Box sx={{position:'absolute',bottom:18,left:'50%',transform:'translateX(-50%)',display:'flex',gap:1}}>
                  {images.map((image,index)=>(
                    <Box key={index} component="button" aria-label={`Show image ${index+1}`} aria-pressed={currentImage===index} onClick={()=>setCurrentImage(index)} sx={{width:currentImage===index?30:10,height:10,padding:0,border:'none',borderRadius:5,cursor:'pointer',backgroundColor:currentImage===index?'#FCA311':'#FFFFFF',transition:'0.3s'}}/>
                  ))}
                </Box>
                <IconButton aria-label={isPlaying?'Pause slideshow':'Play slideshow'} onClick={()=>setIsPlaying(!isPlaying)} sx={{position:'absolute',bottom:10,right:12,color:'white',backgroundColor:'rgba(20,33,61,0.8)'}}>
                  {isPlaying?<PauseIcon/>:<PlayArrowIcon/>}
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{py:{xs:6,md:10}}}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{xs:12,md:6}}>
              <Box sx={{position:'relative',borderRadius:4,overflow:'hidden'}}>
                <Box component="img" src={About2} alt="Sloane and Co experience" sx={{width:'100%',height:{xs:280,md:400},objectFit:'cover',display:'block'}}/>
                <Box sx={{position:'absolute',bottom:20,left:20,backgroundColor:'white',borderRadius:2,p:2}}>
                  <Typography sx={{color:'#14213D',fontWeight:700}}>Thoughtfully Selected.</Typography>
                  <Typography sx={{color:'#64748B',fontSize:'0.8rem'}}>Designed for everyday life.</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{xs:12,md:6}}>
              <Typography sx={subtitle}>WHO WE ARE</Typography>
              <Typography variant="h3" sx={{...heading,fontSize:{xs:'2rem',md:'2.8rem'}}}>
                Technology with a purpose. Shopping with simplicity.
              </Typography>
              <Box sx={{width:65,height:4,backgroundColor:'#FCA311',borderRadius:2,mb:3}}/>
              <Typography sx={{...description,mb:2}}>
                At Sloane & Co., we believe technology should complement the way you live. Our collection brings together modern gadgets, premium accessories, and thoughtfully selected everyday essentials.
              </Typography>
              <Typography sx={{...description,mb:3}}>
                Our goal is to make discovering your next favorite product effortless, enjoyable, and accessible.
              </Typography>
              <Button endIcon={<ArrowForwardIcon/>} onClick={()=>navigate('/#products')} sx={{color:'#14213D',fontWeight:700,textTransform:'none',px:0}}>Explore Our Store</Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{backgroundColor:'#F8FAFC',py:{xs:6,md:8}}}>
        <Container maxWidth="lg">
          <Typography sx={{...subtitle,textAlign:'center'}}>WHAT DRIVES US</Typography>
          <Typography variant="h4" sx={{...heading,textAlign:'center',mb:5}}>Our Mission & Vision</Typography>
          <Grid container spacing={3}>
            {goals.map((item)=>(
              <Grid key={item.title} size={{xs:12,md:6}}>
                <Card elevation={0} sx={{position:'relative',height:'100%',boxSizing:'border-box',p:{xs:3,md:5},borderRadius:3,border:'1px solid #E2E8F0',transition:'0.3s','&:hover':{borderColor:'#FCA311',transform:'translateY(-4px)'}}}>
                  <Typography sx={{position:'absolute',top:15,right:25,color:'#F1F5F9',fontSize:'4rem',fontWeight:800}}>{item.number}</Typography>
                  <Box sx={{...iconStyle,mb:3}}>{item.icon}</Box>
                  <Typography variant="h5" sx={heading}>{item.title}</Typography>
                  <Typography sx={description}>{item.description}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{py:{xs:6,md:9}}}>
        <Container maxWidth="lg">
          <Grid container spacing={5}>
            <Grid size={{xs:12,md:4}}>
              <Typography sx={subtitle}>THE SLOANE STANDARD</Typography>
              <Typography variant="h4" sx={heading}>What Makes Us Different.</Typography>
              <Typography sx={description}>Three principles that shape the shopping experience we want to create.</Typography>
            </Grid>
            <Grid size={{xs:12,md:8}}>
              {values.map((item)=>(
                <Box key={item.title} sx={{display:'flex',alignItems:'flex-start',gap:3,py:3,borderBottom:'1px solid #E2E8F0'}}>
                  <Box sx={iconStyle}>{item.icon}</Box>
                  <Box>
                    <Typography variant="h6" sx={{...heading,mb:0.5}}>{item.title}</Typography>
                    <Typography sx={description}>{item.description}</Typography>
                  </Box>
                </Box>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{backgroundColor:'#F8FAFC',py:{xs:6,md:8}}}>
        <Container maxWidth="lg">
          <Typography sx={{...subtitle,textAlign:'center'}}>THE SHOPPING EXPERIENCE</Typography>
          <Typography variant="h4" sx={{...heading,textAlign:'center'}}>Customer Perspectives</Typography>
          <Typography sx={{color:'#64748B',textAlign:'center',fontSize:'0.85rem',mb:5}}>Sample testimonials for this demonstration store.</Typography>
          <Grid container spacing={3}>
            {reviews.map((item)=>(
              <Grid key={item.id} size={{xs:12,md:4}}>
                <Card elevation={0} sx={{p:3.5,height:'100%',boxSizing:'border-box',borderRadius:3,border:'1px solid #E2E8F0',display:'flex',flexDirection:'column'}}>
                  <FormatQuoteIcon sx={{fontSize:45,color:'#FCA311',mb:1}}/>
                  <Rating value={item.rating} readOnly size="small" sx={{mb:2}}/>
                  <Typography sx={{...description,mb:3,flexGrow:1}}>"{item.review}"</Typography>
                  <Box sx={{display:'flex',alignItems:'center',gap:2}}>
                    <Avatar sx={{backgroundColor:'#14213D',color:'#FCA311',fontWeight:700}}>{item.name.charAt(0)}</Avatar>
                    <Box>
                      <Typography sx={{color:'#14213D',fontWeight:700}}>{item.name}</Typography>
                      <Typography sx={{color:'#64748B',fontSize:'0.75rem'}}>Demo Customer</Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{backgroundColor:'#14213D',color:'white',textAlign:'center',py:{xs:6,md:8}}}>
        <Container maxWidth="md">
          <Typography sx={{...subtitle,color:'#FCA311'}}>YOUR NEXT FAVORITE AWAITS</Typography>
          <Typography variant="h3" sx={{fontWeight:700,fontSize:{xs:'2rem',md:'3rem'},mb:2}}>Be Part of Something Better.</Typography>
          <Typography sx={{color:'#CBD5E1',lineHeight:1.8,mb:4}}>Discover a collection designed around your everyday life.</Typography>
          <Box sx={{display:'flex',justifyContent:'center',flexWrap:'wrap',gap:2}}>
            <Button variant="contained" endIcon={<ArrowForwardIcon/>} onClick={()=>navigate('/#products')} sx={goldButton}>Explore Collection</Button>
            <Button variant="outlined" onClick={()=>navigate('/register')} sx={{borderColor:'#94A3B8',color:'white',fontWeight:600,textTransform:'none',borderRadius:2,px:4,py:1.5,'&:hover':{borderColor:'#FCA311',color:'#FCA311'}}}>Create Account</Button>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}
// import React from 'react'

// export default function About() {
//   const student = {
//     name: "John",
//     age: 23,
//     course: "React"
// };
// localStorage.setItem("studentdetails",JSON.stringify(student));

// console.log( JSON.parse(localStorage.getItem("studentdetails")));
//   return (
//     <div>
      
//     </div>
//   )
// }
