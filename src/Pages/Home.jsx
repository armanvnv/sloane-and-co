import React, {useState} from 'react'
import {Box,Typography,Button,Container,Card,CardMedia,CardContent,CardActions,Grid,Chip,TextField,InputAdornment,IconButton,Snackbar,Alert,Drawer,Divider} from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined'
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import SearchIcon from '@mui/icons-material/Search'
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined'
import LaptopMacOutlinedIcon from '@mui/icons-material/LaptopMacOutlined'
import WatchOutlinedIcon from '@mui/icons-material/WatchOutlined'
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined'
import AppsOutlinedIcon from '@mui/icons-material/AppsOutlined'
import KeyboardOutlinedIcon from '@mui/icons-material/KeyboardOutlined'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import CloseIcon from '@mui/icons-material/Close'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import HeadPhone from '../assets/Images/HeadPhone.png'
import Keyboard from '../assets/Images/Keyboard.png'
import Laptop from '../assets/Images/Laptop.png'
import Poloroid from '../assets/Images/Poloroid.png'
import SmartWatch from '../assets/Images/Smartwatch.png'
import Speaker from '../assets/Images/Speaker.png'
import Gadgets from '../assets/Gadgets.png'

const products = [
  {id:1,name:'Wireless Headphones',price:199,image:HeadPhone,tag:'BEST SELLER',category:'Audio',description:'Immersive sound for your everyday.'},
  {id:2,name:'Premium Laptop',price:999,image:Laptop,tag:'POPULAR',category:'Computers',description:'Power meets modern design.'},
  {id:3,name:'Smart Watch',price:249,image:SmartWatch,tag:'TRENDING',category:'Wearables',description:'Stay connected in style.'},
  {id:4,name:'Gaming Keyboard',price:89,image:Keyboard,tag:'GAMING',category:'Accessories',description:'Precision with every keystroke.'},
  {id:5,name:'Bluetooth Speaker',price:129,image:Speaker,tag:'POPULAR',category:'Audio',description:'Take your music anywhere.'},
  {id:6,name:'Digital Camera',price:699,image:Poloroid,tag:'NEW ARRIVAL',category:'Cameras',description:'Capture moments that matter.'}
]

const categories = [
  {name:'All',icon:<AppsOutlinedIcon/>},
  {name:'Audio',icon:<HeadphonesOutlinedIcon/>},
  {name:'Computers',icon:<LaptopMacOutlinedIcon/>},
  {name:'Wearables',icon:<WatchOutlinedIcon/>},
  {name:'Accessories',icon:<KeyboardOutlinedIcon/>},
  {name:'Cameras',icon:<CameraAltOutlinedIcon/>}
]

const features = [
  {icon:<LocalShippingOutlinedIcon/>,title:'Free Shipping',description:'Delivered right to your doorstep.'},
  {icon:<SecurityOutlinedIcon/>,title:'Secure Payments',description:'Shop with confidence.'},
  {icon:<ReplayOutlinedIcon/>,title:'Easy Returns',description:'Simple and hassle-free.'}
]

export default function Home() {
  const [category,setCategory] = useState('All')
  const [search,setSearch] = useState('')
  const [favorites,setFavorites] = useState([])
  const [cart,setCart] = useState([])
  const [cartOpen,setCartOpen] = useState(false)
  const [message,setMessage] = useState('')
  const [snackbarOpen,setSnackbarOpen] = useState(false)

  const scrollToProducts = ()=>{
    document.getElementById('products')?.scrollIntoView({behavior:'smooth'})
  }

  const filteredProducts = products.filter((product)=>{
    const matchesCategory = category==='All' || product.category===category
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase().trim())
    return matchesCategory && matchesSearch
  })

  const handleCategory = (value)=>{
    setCategory(value)
    setSearch('')
    scrollToProducts()
  }

  const handleFavorite = (id)=>{
    if(favorites.includes(id)){
      setFavorites(favorites.filter((item)=>item!==id))
    }else{
      setFavorites([...favorites,id])
    }
  }

  const handleAddToCart = (product)=>{
    setCart((previousCart)=>[...previousCart,product])
    setMessage(`${product.name} added to your bag!`)
    setSnackbarOpen(true)
  }

  const handleRemoveFromCart = (index)=>{
    setCart((previousCart)=>previousCart.filter((_,i)=>i!==index))
  }

  const cartTotal = cart.reduce((total,product)=>total+product.price,0)

  return (
    <Box sx={{overflowX:'hidden',backgroundColor:'#FFFFFF'}}>
      <Box sx={{backgroundColor:'#14213D',color:'#FFFFFF',py:1.2,overflow:'hidden',whiteSpace:'nowrap'}}>
        <Box sx={{display:'flex',width:'max-content',animation:'marquee 25s linear infinite','@keyframes marquee':{'0%':{transform:'translateX(0)'},'100%':{transform:'translateX(-50%)'}},'&:hover':{animationPlayState:'paused'}}}>
          {[...Array(2)].map((_,index)=>(
            <Box key={index} sx={{display:'flex',alignItems:'center',gap:6,pr:6}}>
              {['Discover Premium Technology','Elevate Your Everyday','Explore Our Latest Collection','Discover More. Experience Better.'].map((item)=>(
                <Typography key={item} sx={{fontSize:'0.85rem',fontWeight:600,letterSpacing:1}}>
                  <Box component="span" sx={{color:'#FCA311',mr:2}}>✦</Box>
                  {item}
                </Typography>
              ))}
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{background:'linear-gradient(120deg, #0F172A, #14213D, #1E3A5F)',color:'white',py:{xs:6,md:9}}}>
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            <Grid size={{xs:12,md:6}}>
              <Typography sx={{color:'#FCA311',fontSize:'0.8rem',fontWeight:700,letterSpacing:3,mb:3}}>THE MODERN TECH COLLECTION</Typography>
              <Typography component="h1" sx={{fontSize:{xs:'2.8rem',sm:'3.5rem',md:'4.3rem'},fontWeight:800,lineHeight:1.1,letterSpacing:'-2px',mb:3}}>
                Upgrade Your
                <Box component="span" sx={{display:'block',color:'#FCA311'}}>Everyday.</Box>
              </Typography>
              <Typography sx={{color:'#CBD5E1',fontSize:'1.05rem',lineHeight:1.9,maxWidth:450,mb:4}}>
                Thoughtfully selected technology and premium accessories designed to complement your lifestyle.
              </Typography>
              <Button variant="contained" endIcon={<ArrowForwardIcon/>} onClick={()=>handleCategory('All')} sx={{backgroundColor:'#FCA311',color:'#14213D',borderRadius:2,px:4,py:1.7,fontWeight:700,textTransform:'none',boxShadow:'none','&:hover':{backgroundColor:'#FFB733',boxShadow:'none'}}}>Explore Collection</Button>
              <Typography sx={{color:'#94A3B8',fontSize:'0.8rem',mt:3}}>Designed for the way you live.</Typography>
            </Grid>
            <Grid size={{xs:12,md:6}}>
              <Box sx={{borderRadius:5,overflow:'hidden',position:'relative'}}>
                <Box component="img" src={Gadgets} alt="Premium technology collection" sx={{width:'100%',display:'block',objectFit:'contain',borderRadius:5}}/>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{borderBottom:'1px solid #E2E8F0',backgroundColor:'#FFFFFF',py:3.5}}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {features.map((item)=>(
              <Grid key={item.title} size={{xs:12,sm:4}}>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:{xs:'flex-start',md:'center'},gap:2}}>
                  <Box sx={{color:'#B77910',backgroundColor:'#FFF3DB',width:48,height:48,borderRadius:2,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                    {item.icon}
                  </Box>
                  <Box>
                    <Typography sx={{color:'#14213D',fontWeight:700,fontSize:'0.95rem'}}>{item.title}</Typography>
                    <Typography sx={{color:'#64748B',fontSize:'0.8rem'}}>{item.description}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{py:{xs:5,md:7}}}>
        <Container maxWidth="lg">
          <Typography sx={{color:'#B77910',fontSize:'0.75rem',fontWeight:700,letterSpacing:3,mb:1}}>EXPLORE YOUR INTERESTS</Typography>
          <Typography variant="h4" sx={{color:'#14213D',fontWeight:700,mb:4}}>Shop by Category</Typography>
          <Grid container spacing={2}>
            {categories.map((item)=>(
              <Grid key={item.name} size={{xs:6,sm:4,md:2}}>
                <Box component="button" onClick={()=>handleCategory(item.name)} sx={{width:'100%',backgroundColor:category===item.name?'#14213D':'#F8FAFC',color:category===item.name?'#FFFFFF':'#14213D',border:'1px solid',borderColor:category===item.name?'#14213D':'#E2E8F0',borderRadius:3,py:3,px:1,textAlign:'center',cursor:'pointer',transition:'0.3s','&:hover':{borderColor:'#FCA311',transform:'translateY(-4px)'}}}>
                  <Box sx={{mb:1.5,'& svg':{fontSize:32}}}>{item.icon}</Box>
                  <Typography sx={{fontWeight:600,fontSize:'0.9rem'}}>{item.name}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid size={{xs:12,md:6}}>
            <Box sx={{backgroundColor:'#F1F5F9',borderRadius:4,p:{xs:3,md:4},minHeight:240,display:'flex',alignItems:'center',justifyContent:'space-between',gap:2}}>
              <Box sx={{flex:1}}>
                <Typography sx={{color:'#B77910',fontSize:'0.75rem',fontWeight:700,letterSpacing:2,mb:2}}>THE AUDIO EDIT</Typography>
                <Typography variant="h5" sx={{color:'#14213D',fontWeight:700,mb:2}}>Sound That Moves You.</Typography>
                <Button endIcon={<ArrowForwardIcon/>} onClick={()=>handleCategory('Audio')} sx={{color:'#14213D',textTransform:'none',fontWeight:700,px:0}}>Shop Audio</Button>
              </Box>
              <Box component="img" src={HeadPhone} alt="Wireless headphones" sx={{width:'40%',maxHeight:190,objectFit:'contain',mixBlendMode:'multiply'}}/>
            </Box>
          </Grid>
          <Grid size={{xs:12,md:6}}>
            <Box sx={{backgroundColor:'#FFF3DB',borderRadius:4,p:{xs:3,md:4},minHeight:240,display:'flex',alignItems:'center',justifyContent:'space-between',gap:2}}>
              <Box sx={{flex:1}}>
                <Typography sx={{color:'#B77910',fontSize:'0.75rem',fontWeight:700,letterSpacing:2,mb:2}}>SMART LIVING</Typography>
                <Typography variant="h5" sx={{color:'#14213D',fontWeight:700,mb:2}}>Technology Meets Style.</Typography>
                <Button endIcon={<ArrowForwardIcon/>} onClick={()=>handleCategory('Wearables')} sx={{color:'#14213D',textTransform:'none',fontWeight:700,px:0}}>Shop Wearables</Button>
              </Box>
              <Box component="img" src={SmartWatch} alt="Smart watch" sx={{width:'40%',maxHeight:190,objectFit:'contain',mixBlendMode:'multiply'}}/>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Box id="products" sx={{py:{xs:6,md:9},scrollMarginTop:'110px'}}>
        <Container maxWidth="lg">
          <Box sx={{display:'flex',flexDirection:{xs:'column',md:'row'},justifyContent:'space-between',alignItems:{xs:'stretch',md:'center'},gap:3,mb:4}}>
            <Box>
              <Typography sx={{color:'#B77910',fontSize:'0.75rem',fontWeight:700,letterSpacing:3,mb:1}}>CURATED FOR YOU</Typography>
              <Typography variant="h4" sx={{color:'#14213D',fontWeight:700}}>Featured Products</Typography>
              <Typography sx={{color:'#64748B',mt:1}}>Discover your next everyday essential.</Typography>
            </Box>
            <TextField placeholder="Search products..." value={search} onChange={(e)=>setSearch(e.target.value)} size="small" sx={{width:{xs:'100%',md:300},'& .MuiOutlinedInput-root':{borderRadius:3,backgroundColor:'#F8FAFC'}}} slotProps={{htmlInput:{'aria-label':'Search products'},input:{startAdornment:<InputAdornment position="start"><SearchIcon sx={{color:'#64748B'}}/></InputAdornment>}}}/>
          </Box>

          <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:2,mb:3}}>
            <Box sx={{display:'flex',gap:2,alignItems:'center'}}>
              <Chip label={category==='All'?'All Products':category} onDelete={category!=='All'?()=>setCategory('All'):undefined} sx={{backgroundColor:'#14213D',color:'white',fontWeight:600,'& .MuiChip-deleteIcon':{color:'#FFFFFF'}}}/>
              <Typography sx={{color:'#64748B',fontSize:'0.85rem'}}>{filteredProducts.length} products</Typography>
            </Box>
            <Button startIcon={<ShoppingBagOutlinedIcon/>} onClick={()=>setCartOpen(true)} sx={{color:'#14213D',textTransform:'none',fontWeight:600}}>My Bag ({cart.length})</Button>
          </Box>

          <Grid container spacing={3}>
            {filteredProducts.map((product)=>(
              <Grid key={product.id} size={{xs:12,sm:6,md:4}}>
                <Card elevation={0} sx={{height:'100%',display:'flex',flexDirection:'column',border:'1px solid #E2E8F0',borderRadius:3,overflow:'hidden',transition:'0.3s','&:hover':{boxShadow:'0 12px 35px rgba(15,23,42,0.09)',transform:'translateY(-5px)'},'&:hover .product-image':{transform:'scale(1.06)'}}}>
                  <Box sx={{position:'relative',backgroundColor:'#F8FAFC',overflow:'hidden',p:4}}>
                    <Chip label={product.tag} size="small" sx={{position:'absolute',top:14,left:14,zIndex:1,backgroundColor:'#FFFFFF',color:'#14213D',fontWeight:700,fontSize:'0.65rem',border:'1px solid #E2E8F0'}}/>
                    <IconButton aria-label={favorites.includes(product.id)?'Remove from favorites':'Add to favorites'} aria-pressed={favorites.includes(product.id)} onClick={()=>handleFavorite(product.id)} sx={{position:'absolute',top:12,right:12,zIndex:1,backgroundColor:'#FFFFFF','&:hover':{backgroundColor:'#FFFFFF'}}}>
                      {favorites.includes(product.id)?<FavoriteIcon sx={{color:'#E53935'}}/>:<FavoriteBorderIcon sx={{color:'#14213D'}}/>}
                    </IconButton>
                    <CardMedia className="product-image" component="img" image={product.image} alt={product.name} sx={{height:210,width:'100%',objectFit:'contain',mixBlendMode:'multiply',transition:'transform 0.4s ease'}}/>
                  </Box>
                  <CardContent sx={{p:3,flexGrow:1}}>
                    <Typography sx={{color:'#64748B',fontSize:'0.75rem',textTransform:'uppercase',letterSpacing:1,mb:1}}>{product.category}</Typography>
                    <Typography variant="h6" sx={{color:'#14213D',fontWeight:700,fontSize:'1.1rem',mb:1}}>{product.name}</Typography>
                    <Typography sx={{color:'#64748B',fontSize:'0.85rem',mb:2}}>{product.description}</Typography>
                    <Typography variant="h5" sx={{color:'#14213D',fontWeight:800}}>${product.price}</Typography>
                  </CardContent>
                  <CardActions sx={{px:3,pb:3}}>
                    <Button variant="outlined" fullWidth startIcon={<ShoppingBagOutlinedIcon/>} onClick={()=>handleAddToCart(product)} sx={{color:'#14213D',borderColor:'#CBD5E1',borderRadius:2,py:1.2,textTransform:'none',fontWeight:700,transition:'0.3s','&:hover':{backgroundColor:'#14213D',borderColor:'#14213D',color:'#FFFFFF'}}}>Add to Bag</Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          {filteredProducts.length===0 && (
            <Box sx={{textAlign:'center',py:8}}>
              <SearchIcon sx={{fontSize:60,color:'#CBD5E1',mb:2}}/>
              <Typography variant="h5" sx={{color:'#14213D',fontWeight:700}}>No products found</Typography>
              <Typography sx={{color:'#64748B',mt:1,mb:3}}>Try a different search or category.</Typography>
              <Button variant="contained" onClick={()=>{setCategory('All');setSearch('')}} sx={{backgroundColor:'#14213D',textTransform:'none'}}>View All Products</Button>
            </Box>
          )}
        </Container>
      </Box>

      <Box sx={{backgroundColor:'#14213D',color:'#FFFFFF',py:{xs:6,md:8},textAlign:'center'}}>
        <Container maxWidth="md">
          <Typography sx={{color:'#FCA311',letterSpacing:3,fontSize:'0.75rem',fontWeight:700,mb:2}}>SLOANE & CO.</Typography>
          <Typography variant="h3" sx={{fontWeight:700,fontSize:{xs:'2rem',md:'3rem'},mb:2}}>Discover More. Experience Better.</Typography>
          <Typography sx={{color:'#CBD5E1',mb:4}}>Exceptional technology for extraordinary everyday moments.</Typography>
          <Button variant="contained" endIcon={<ArrowForwardIcon/>} onClick={()=>handleCategory('All')} sx={{backgroundColor:'#FCA311',color:'#14213D',px:4,py:1.5,borderRadius:2,fontWeight:700,textTransform:'none','&:hover':{backgroundColor:'#FFB733'}}}>Explore the Store</Button>
        </Container>
      </Box>

      <Drawer anchor="right" open={cartOpen} onClose={()=>setCartOpen(false)}>
        <Box sx={{width:{xs:'85vw',sm:400},p:3,boxSizing:'border-box'}}>
          <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center',mb:3}}>
            <Typography variant="h5" sx={{fontWeight:700,color:'#14213D'}}>Your Shopping Bag</Typography>
            <IconButton aria-label="Close shopping bag" onClick={()=>setCartOpen(false)}>
              <CloseIcon/>
            </IconButton>
          </Box>
          <Divider/>
          {cart.length===0?(
            <Box sx={{textAlign:'center',py:8}}>
              <ShoppingBagOutlinedIcon sx={{fontSize:65,color:'#CBD5E1'}}/>
              <Typography sx={{mt:2,color:'#64748B'}}>Your shopping bag is empty.</Typography>
            </Box>
          ):(
            <>
              {cart.map((product,index)=>(
                <Box key={`${product.id}-${index}`} sx={{display:'flex',alignItems:'center',gap:2,py:3,borderBottom:'1px solid #E2E8F0'}}>
                  <Box component="img" src={product.image} alt={product.name} sx={{width:65,height:65,objectFit:'contain'}}/>
                  <Box sx={{flexGrow:1}}>
                    <Typography sx={{fontWeight:600,color:'#14213D'}}>{product.name}</Typography>
                    <Typography sx={{color:'#64748B'}}>${product.price}</Typography>
                  </Box>
                  <IconButton aria-label={`Remove ${product.name}`} onClick={()=>handleRemoveFromCart(index)}>
                    <DeleteOutlineIcon/>
                  </IconButton>
                </Box>
              ))}
              <Box sx={{display:'flex',justifyContent:'space-between',mt:4,mb:2}}>
                <Typography variant="h6" sx={{fontWeight:700}}>Total</Typography>
                <Typography variant="h6" sx={{fontWeight:700}}>${cartTotal}</Typography>
              </Box>
              <Typography variant="caption" sx={{color:'#64748B'}}>Demo shopping bag. Checkout is not connected yet.</Typography>
            </>
          )}
          <Button variant="contained" fullWidth onClick={()=>setCartOpen(false)} sx={{mt:3,py:1.5,backgroundColor:'#14213D',textTransform:'none',borderRadius:2}}>Continue Shopping</Button>
        </Box>
      </Drawer>

      <Snackbar open={snackbarOpen} autoHideDuration={2500} onClose={()=>setSnackbarOpen(false)} anchorOrigin={{vertical:'bottom',horizontal:'center'}}>
        <Alert severity="success" variant="filled" onClose={()=>setSnackbarOpen(false)}>{message}</Alert>
      </Snackbar>
    </Box>
  )
}