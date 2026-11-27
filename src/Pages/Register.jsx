import React, {useState} from 'react'
import {TextField,Typography,Paper,Button,Box} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import TextareaAutosize from '@mui/material/TextareaAutosize'
import {useNavigate} from 'react-router-dom'

export default function Register() {
  const [data,setData] = useState({name:'',email:'',phone:'',password:'',address:''})
  const navigate = useNavigate()

  const handlechange = (e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }

  const handlesubmit = ()=>{
  console.log("form data",data)

  const existingusers = JSON.parse(localStorage.getItem("Users")) || []
  console.log("data displayed",existingusers)

  const allusers = [...existingusers,data]
  localStorage.setItem("Users",JSON.stringify(allusers))
  sessionStorage.setItem("Users",JSON.stringify(allusers))

  alert('Registration form submitted')
}

  const style = {marginBottom:"20px"}

  return (
    <Box sx={{display:"flex",justifyContent:"center",alignItems:"center",minHeight:"85vh",backgroundColor:"#F5F7FA",p:4}}>
      <Paper elevation={6} sx={{display:"flex",flexDirection:{xs:"column",md:"row"},width:"100%",maxWidth:"1100px",borderRadius:4,overflow:"hidden"}}>
        <Box sx={{flex:1,background:"linear-gradient(135deg, #0F172A, #14213D, #1E3A5F)",color:"white",p:5,display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <ShoppingBagOutlinedIcon sx={{fontSize:65,color:"#FCA311",mb:3}}/>
          <Typography sx={{color:"#FCA311",letterSpacing:3,fontWeight:"bold",mb:2}}>SLOANE & CO.</Typography>
          <Typography variant="h3" sx={{fontWeight:"bold",mb:1}}>Your Journey</Typography>
          <Typography variant="h3" sx={{fontWeight:"bold",color:"#FCA311",mb:3}}>Starts Here.</Typography>
          <Typography sx={{color:"#CBD5E1",lineHeight:1.8,mb:4}}>Create your account and discover a world of modern technology, premium accessories and everyday essentials.</Typography>
          <Typography sx={{color:"#FCA311",fontWeight:"bold"}}>Discover more. Experience better.</Typography>
        </Box>

        <Box sx={{flex:1,p:{xs:3,md:5},backgroundColor:"white"}}>
          <Typography variant="h4" sx={{color:"#14213D",fontWeight:"bold",mb:1}}>Create an account.</Typography>
          <Typography sx={{color:"#64748B",mb:3}}>Join us and discover your next favorite.</Typography>
          <TextField label="Name" placeholder="Enter your name" variant="outlined" fullWidth style={style} type="text" name="name" onChange={handlechange}/>
          <TextField label="Mail" placeholder="Enter your Email" variant="outlined" fullWidth style={style} type="text" name="email" onChange={handlechange}/>
          <TextField label="Phone" placeholder="Enter your phone number" variant="outlined" fullWidth style={style} type="tel" name="phone" onChange={handlechange}/>
          <TextField label="Password" placeholder="Enter your password" variant="outlined" fullWidth style={style} type="password" name="password" onChange={handlechange}/>
          <TextareaAutosize aria-label="Home address" placeholder="Enter Home Address" minRows={3} style={{width:"100%",marginBottom:20,padding:12,boxSizing:"border-box",borderRadius:5,border:"1px solid #BDBDBD",fontFamily:"Roboto, Arial, sans-serif",fontSize:16}} name="address" onChange={handlechange}/>
          <Button variant="contained" endIcon={<SendIcon/>} fullWidth onClick={handlesubmit} sx={{backgroundColor:"#FCA311",color:"#14213D",fontWeight:"bold",borderRadius:2,py:1.5,"&:hover":{backgroundColor:"#FFB733"}}}>Create Account</Button>
          <Typography sx={{textAlign:"center",color:"#64748B",mt:3}}>Already have an account?</Typography>
          <Button fullWidth onClick={()=>navigate('/login')} sx={{color:"#14213D",fontWeight:"bold"}}>Sign In</Button>
        </Box>
      </Paper>
    </Box>
  )
}