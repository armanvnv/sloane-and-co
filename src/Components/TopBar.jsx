import React, {useState,useEffect} from 'react'
import {AppBar,Box,Toolbar,Typography,IconButton,Container,Button,Menu,MenuItem,Tooltip,Divider} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined'
import LoginIcon from '@mui/icons-material/Login'
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined'
import {useNavigate,useLocation} from 'react-router-dom'
import Logo from '../assets/Images/Logo.png'

const pages = [
  {label:'Home',path:'/'},
  {label:'Shop',path:'/#products'},
  {label:'About Us',path:'/about'}
]

export default function TopBar() {
  const [nav,setNav] = useState(null)
  const [user,setUser] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigate = (path)=>{
    navigate(path)
    setNav(null)
    setUser(null)
  }

  const currentPath = location.pathname.toLowerCase()+location.hash

  useEffect(()=>{
    if(location.hash==='#products'){
      const products = document.getElementById('products')
      if(products){
        products.scrollIntoView({behavior:'smooth'})
      }
    }else{
      window.scrollTo(0,0)
    }
  },[location])

  return (
    <AppBar position="sticky" elevation={0} sx={{backgroundColor:'#FFFFFF',color:'#14213D',borderBottom:'1px solid #E2E8F0',top:0}}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{minHeight:{xs:70,md:85},display:'flex',justifyContent:'space-between'}}>
          <Box sx={{display:{xs:'flex',md:'none'}}}>
            <IconButton aria-label="Open navigation menu" onClick={(e)=>setNav(e.currentTarget)} sx={{color:'#14213D'}}>
              <MenuIcon/>
            </IconButton>
            <Menu anchorEl={nav} open={nav!==null} onClose={()=>setNav(null)} slotProps={{paper:{sx:{mt:2,minWidth:190,borderRadius:3}}}}>
              {pages.map((page)=>(
                <MenuItem key={page.label} onClick={()=>handleNavigate(page.path)} sx={{py:1.5,fontWeight:600,color:'#14213D'}}>
                  {page.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box component="button" onClick={()=>handleNavigate('/')} aria-label="Sloane and Co home" sx={{display:'flex',alignItems:'center',background:'transparent',border:'none',padding:0,cursor:'pointer'}}>
            <Box component="img" src={Logo} alt="Sloane & Co" sx={{width:{xs:130,md:165},height:'auto',borderRadius:2,objectFit:'contain'}}/>
          </Box>

          <Box sx={{display:{xs:'none',md:'flex'},alignItems:'center',justifyContent:'center',flexGrow:1,gap:4}}>
            {pages.map((page)=>{
              const active = currentPath===page.path || (page.path==='/' && currentPath==='/home')
              return (
                <Button key={page.label} onClick={()=>handleNavigate(page.path)} sx={{color:active?'#B77910':'#14213D',fontWeight:600,fontSize:'0.95rem',textTransform:'none',letterSpacing:'0.3px',position:'relative',px:1.5,py:1.5,transition:'0.3s','&:hover':{color:'#B77910',backgroundColor:'transparent'},'&::after':{content:'""',position:'absolute',bottom:3,left:'50%',transform:'translateX(-50%)',width:active?'80%':'0%',height:'2px',backgroundColor:'#FCA311',borderRadius:2,transition:'0.3s'},'&:hover::after':{width:'80%'}}}>
                  {page.label}
                </Button>
              )
            })}
          </Box>

          <Box sx={{display:'flex',alignItems:'center',gap:1.5}}>
            <Tooltip title="My Account">
              <IconButton aria-label="Open account menu" onClick={(e)=>setUser(e.currentTarget)} sx={{color:'#14213D',border:'1px solid #E2E8F0',width:43,height:43,transition:'0.3s','&:hover':{backgroundColor:'#FFF3DB',borderColor:'#FCA311',color:'#B77910'}}}>
                <PersonOutlineIcon/>
              </IconButton>
            </Tooltip>
            <Box sx={{display:{xs:'none',md:'block'}}}>
              <Typography sx={{fontSize:'0.7rem',color:'#64748B'}}>Welcome</Typography>
              <Typography sx={{fontSize:'0.85rem',fontWeight:700,color:'#14213D'}}>My Account</Typography>
            </Box>
            <Menu anchorEl={user} open={user!==null} onClose={()=>setUser(null)} anchorOrigin={{vertical:'bottom',horizontal:'right'}} transformOrigin={{vertical:'top',horizontal:'right'}} slotProps={{paper:{sx:{mt:2,minWidth:230,borderRadius:3,border:'1px solid #E2E8F0',boxShadow:'0 10px 35px rgba(0,0,0,0.12)'}}}}>
              <Box sx={{px:2.5,py:1.5}}>
                <Typography sx={{fontWeight:700,color:'#14213D'}}>Welcome to Sloane & Co.</Typography>
                <Typography sx={{fontSize:'0.8rem',color:'#64748B',mt:0.5}}>Discover your next favorite.</Typography>
              </Box>
              <Divider/>
              <MenuItem onClick={()=>handleNavigate('/login')} sx={{gap:2,py:1.8}}>
                <LoginIcon fontSize="small" sx={{color:'#14213D'}}/>
                Sign In
              </MenuItem>
              <MenuItem onClick={()=>handleNavigate('/register')} sx={{gap:2,py:1.8}}>
                <PersonAddOutlinedIcon fontSize="small" sx={{color:'#14213D'}}/>
                Create Account
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}