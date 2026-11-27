import React from 'react'
import {Box,Container,Typography,Grid,IconButton,Divider} from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram'
import FacebookIcon from '@mui/icons-material/Facebook'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import {useNavigate} from 'react-router-dom'
import Logo from '../assets/Images/Logo.png'

const footerLinks = [
  {name:'Home',path:'/'},
  {name:'Shop',path:'/#products'},
  {name:'About Us',path:'/about'},
  {name:'Sign In',path:'/login'},
  {name:'Create Account',path:'/register'}
]

const socialIcons = [
  {name:'Instagram',icon:<InstagramIcon/>},
  {name:'Facebook',icon:<FacebookIcon/>},
  {name:'Email',icon:<EmailOutlinedIcon/>}
]

export default function Footer() {
  const navigate = useNavigate()

  const scrollToTop = ()=>{
    window.scrollTo({top:0,behavior:'smooth'})
  }

  return (
    <Box component="footer" sx={{backgroundColor:'#0F172A',color:'#FFFFFF',borderTop:'1px solid rgba(255,255,255,0.08)',mt:0}}>
      <Container maxWidth="lg">
        <Box sx={{py:{xs:5,md:7}}}>
          <Grid container spacing={5}>
            <Grid size={{xs:12,sm:6,md:5}}>
              <Box component="img" src={Logo} alt="Sloane and Co" onClick={()=>navigate('/')} sx={{width:175,height:'auto',objectFit:'contain',borderRadius:2,cursor:'pointer',mb:3}}/>
              <Typography sx={{color:'#CBD5E1',fontSize:'0.95rem',lineHeight:1.9,maxWidth:340,mb:3}}>
                Elevate your everyday with thoughtfully selected technology, premium accessories, and modern essentials.
              </Typography>
              <Box sx={{width:50,height:3,backgroundColor:'#FCA311',borderRadius:2,mb:2}}/>
              <Typography sx={{color:'#FCA311',fontSize:'0.75rem',fontWeight:600,letterSpacing:2}}>DISCOVER MORE. EXPERIENCE BETTER.</Typography>
            </Grid>

            <Grid size={{xs:6,sm:6,md:3}}>
              <Typography variant="h6" sx={{color:'#FFFFFF',fontSize:'1rem',fontWeight:700,mb:2.5}}>Explore</Typography>
              {footerLinks.map((item)=>(
                <Box component="button" key={item.name} onClick={()=>navigate(item.path)} sx={{display:'flex',alignItems:'center',gap:1,backgroundColor:'transparent',border:'none',padding:0,mb:2,color:'#94A3B8',cursor:'pointer',textAlign:'left',transition:'0.3s','&:hover':{color:'#FCA311',transform:'translateX(5px)'}}}>
                  <ArrowForwardIcon sx={{fontSize:14}}/>
                  <Typography sx={{fontSize:'0.9rem'}}>{item.name}</Typography>
                </Box>
              ))}
            </Grid>

            <Grid size={{xs:12,sm:6,md:4}}>
              <Typography variant="h6" sx={{color:'#FFFFFF',fontSize:'1rem',fontWeight:700,mb:2.5}}>Stay Connected</Typography>
              <Typography sx={{color:'#94A3B8',fontSize:'0.9rem',lineHeight:1.8,maxWidth:300,mb:3}}>
                Discover the latest collections, technology trends, and inspiration for your everyday lifestyle.
              </Typography>
              <Box sx={{display:'flex',gap:1.5}}>
                {socialIcons.map((item)=>(
                  <Box key={item.name} title={item.name} aria-label={item.name} sx={{width:44,height:44,borderRadius:2,border:'1px solid #334155',color:'#CBD5E1',backgroundColor:'#1E293B',display:'flex',alignItems:'center',justifyContent:'center',transition:'0.3s','&:hover':{backgroundColor:'#FCA311',borderColor:'#FCA311',color:'#14213D',transform:'translateY(-4px)'}}}>
                    {item.icon}
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{borderColor:'rgba(255,255,255,0.1)'}}/>

        <Box sx={{display:'flex',flexDirection:{xs:'column',md:'row'},justifyContent:'space-between',alignItems:'center',textAlign:{xs:'center',md:'left'},gap:2,py:3}}>
          <Typography sx={{color:'#94A3B8',fontSize:'0.8rem'}}>© {new Date().getFullYear()} Sloane & Co. All rights reserved.</Typography>
          <Typography sx={{color:'#64748B',fontSize:'0.8rem',letterSpacing:0.5}}>Thoughtfully designed for modern living.</Typography>
          <Box sx={{display:'flex',alignItems:'center',gap:1}}>
            <Typography sx={{color:'#94A3B8',fontSize:'0.8rem'}}>Back to top</Typography>
            <IconButton aria-label="Back to top" onClick={scrollToTop} sx={{width:38,height:38,borderRadius:2,backgroundColor:'#1E293B',border:'1px solid #334155',color:'#FCA311',transition:'0.3s','&:hover':{backgroundColor:'#FCA311',color:'#14213D',borderColor:'#FCA311',transform:'translateY(-3px)'}}}>
              <KeyboardArrowUpIcon/>
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}