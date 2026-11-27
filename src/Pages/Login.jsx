import React, {useState} from 'react'
import {TextField,Typography,Paper,Button,Box} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import {useNavigate} from 'react-router-dom'

export default function Login() {
  const [login,setLogin] = useState({email:'',password:''})
  const navigate = useNavigate()

  const handlechange = (e)=>{
    console.log(e)
    console.log({[e.target.name]:e.target.value})
    setLogin({...login,[e.target.name]:e.target.value})
  }

  const handlelogin = ()=>{
    const allusers = JSON.parse(localStorage.getItem("Users")) || []

    const matchuser = allusers.find((checkuser) => checkuser.email === login.email && checkuser.password === login.password)
    if(matchuser){
      localStorage.setItem("loggedInUser", JSON.stringify(matchuser))
      alert("Login successful")
    }else{
      alert("Invalid credentials")
    }
  }

  const style = {marginBottom:"20px"}

  return (
    <Box sx={{display:"flex",justifyContent:"center",alignItems:"center",minHeight:"75vh",backgroundColor:"#F5F7FA",p:4}}>
      <Paper elevation={6} sx={{display:"flex",flexDirection:{xs:"column",md:"row"},width:"100%",maxWidth:"1100px",borderRadius:4,overflow:"hidden"}}>
        <Box sx={{flex:1,background:"linear-gradient(135deg, #0F172A, #14213D, #1E3A5F)",color:"white",p:5,display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <ShoppingBagOutlinedIcon sx={{fontSize:65,color:"#FCA311",mb:3}}/>
          <Typography sx={{color:"#FCA311",letterSpacing:3,fontWeight:"bold",mb:2}}>SLOANE & CO.</Typography>
          <Typography variant="h3" sx={{fontWeight:"bold",mb:1}}>Your Next</Typography>
          <Typography variant="h3" sx={{fontWeight:"bold",color:"#FCA311",mb:3}}>Favorite Awaits.</Typography>
          <Typography sx={{color:"#CBD5E1",lineHeight:1.8,mb:4}}>Sign in to explore our collection of modern technology, premium accessories and everyday essentials.</Typography>
          <Typography sx={{color:"#FCA311",fontWeight:"bold"}}>Discover more. Experience better.</Typography>
        </Box>

        <Box sx={{flex:1,p:{xs:3,md:5},backgroundColor:"white",display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <Typography variant="h4" sx={{color:"#14213D",fontWeight:"bold",mb:1}}>Welcome back.</Typography>
          <Typography sx={{color:"#64748B",mb:3}}>Enter your details to continue.</Typography>
          <TextField label="Mail" placeholder="Enter your Email" variant="outlined" fullWidth style={style} type="text" name="email" onChange={handlechange}/>
          <TextField label="Password" placeholder="Enter your password" variant="outlined" fullWidth style={style} type="password" name="password" onChange={handlechange}/>
          <Button variant="contained" endIcon={<SendIcon/>} fullWidth onClick={handlelogin} sx={{backgroundColor:"#FCA311",color:"#14213D",fontWeight:"bold",borderRadius:2,py:1.5,"&:hover":{backgroundColor:"#FFB733"}}}>Sign In</Button>
          <Typography sx={{textAlign:"center",color:"#64748B",mt:3}}>Don't have an account?</Typography>
          <Button fullWidth onClick={()=>navigate('/register')} sx={{color:"#14213D",fontWeight:"bold"}}>Create an Account</Button>
        </Box>
      </Paper>
    </Box>
  )
}