import React, {useEffect, useState}from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';


let root = createRoot(document.getElementById('root'))


function Shop(){

  const [lightbox, setLightbox] = useState(false)
  const [sms, setSms] = useState(false)
  const [nothing, setNothing] = useState(false)
  const [open, setOpen] = useState(false)
  const [incart, setIncart] = useState(false)
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(1)
  const [price, setPrice] = useState(125)
  const images = [
    'https://tse1.mm.bing.net/th/id/OIP.gaxmc98EeCQuEAbVZVrcGgHaI5?pid=Api',
    'https://tse3.mm.bing.net/th/id/OIP.2UXrPXl7OL9g5O5dpF6DxQHaI5?pid=Api',
    'https://tse2.mm.bing.net/th/id/OIP.PrqIJ1DBR_pyISGovRGCnAHaLH?pid=Api',
    'https://tse4.mm.bing.net/th/id/OIP.Y6Z5BsHMln-Ngu-M7VJYIQHaHa?pid=Api'
   ]

const [number, setNumber] = useState(0)
const isMobile = window.innerWidth <= 768

useEffect(() => {
  if(isMobile){
    setLightbox(true)
  }
}, [])

async function rightArrow() {
setIndex((prev) => (prev + 1) % images.length);
  
}

async function leftArrow() {
   setIndex((prev) => (prev - 1 + images.length) % images.length);
}
 
function more(){
  setCount(prev => prev + 1)
}

function less(){
  if(count != 1){
     setCount(prev => prev - 1)
  }
 
}

function message(){
  setSms(true)
  setNumber(prev => prev + count)
 
}

function check(){
  setOpen(true)
  if(number == 0 ){
    setNothing(true)
  } else {
    setIncart(true)
  }
}

function deleting(){
  setIncart(false)
  setNothing(true)
}

return(
    <>
    <header>
      <p id='sneakers'>sneakers</p>
      <p className='more' id='col' title='its just an example'>Collections</p>
      <p className='more' id='men' title='its just an example'>Men</p>
      <p className='more' id='women' title='its just an example'>Women</p>
      <p className='more' id='about' title='its just an example'>About</p>
      <p className='more' id='contact' title='its just an example'>Contact</p>
      <a  title="Image from freeiconspng.com"><img src="https://www.freeiconspng.com/uploads/grocery-cart-icon-9.png" width="30" alt="Vector Icon Grocery Cart"  id='cart' onClick={check}/>{sms && (<div id='cart3'>{number}</div>)}</a>
      <div id='pfp'>
        <a href="https://www.freeiconspng.com/img/898" title="Image from freeiconspng.com"><img src="https://www.freeiconspng.com/uploads/profile-icon-9.png" width="60" alt="Png Save Profile" /></a>
      </div>
      <div id='options'>
        <div className='line'></div>
        <div className='line'></div>
        <div className='line'></div>
      </div>
    </header>

      <img src='https://tse1.mm.bing.net/th/id/OIP.gaxmc98EeCQuEAbVZVrcGgHaI5?pid=Api' id='shoe' onClick={() => {setLightbox(true)}}/>
      
    <div id='mini-photos' onClick={() => {setLightbox(true)}}>
        <img src='https://tse1.mm.bing.net/th/id/OIP.gaxmc98EeCQuEAbVZVrcGgHaI5?pid=Api' className='mini-shoes' />
        <img src='https://tse3.mm.bing.net/th/id/OIP.2UXrPXl7OL9g5O5dpF6DxQHaI5?pid=Api'className='mini-shoes'/>
        <img src='https://tse2.mm.bing.net/th/id/OIP.PrqIJ1DBR_pyISGovRGCnAHaLH?pid=Api' className='mini-shoes'/>
        <img src='https://tse4.mm.bing.net/th/id/OIP.Y6Z5BsHMln-Ngu-M7VJYIQHaHa?pid=Api' className='mini-shoes'/>
    </div>

        <div id='add-to-cart'>
          <p id='company'>SNEAKER COMPANY</p>
          <p className='context'>Fall limited edition 
           </p>
          <p className='context' id='sneakers-sign'>sneakers</p>
<p className='name'>These low-profile sneakers are your perfect casual wear</p>
<p className='name'>companion. Featuring a durable rubber outer sole, they'll </p>
<p className='name'>withstand everything the weather can offer.</p>          
          <p id='price'></p>
          <p id='dollars'>$</p>
          <p id='discount'>{price * count}</p>
          <p id='real-discount'>250</p>
          <div id='amount'><p id='minus' onClick={less}>-</p><p id='plus' onClick={more}>+</p><p id='count'>{count}</p></div>
          <button id='add' onClick={message}>Add to cart</button>
        </div>

     {lightbox && ( 

      <div id='lightbox' >
        <button id='cancel' onClick={() => {setLightbox(false)}}></button>
        <img src={images[index]} id='shoe2' />
        <button className='scroll' id='right' onClick={rightArrow}></button>
        <button className='scroll' id='left'onClick={leftArrow}></button>

        
      </div>
    
     )}

     {open && (
      
    <div id='cart-page'>
      {nothing && (<p id='nothing'>There is nothing in the cart yet</p>)}
      {incart && (
        <div id='inCart'>
          <img src='https://tse1.mm.bing.net/th/id/OIP.gaxmc98EeCQuEAbVZVrcGgHaI5?pid=Api' id='inCartImage' />
        <a  title="Delete"><img src="https://www.freeiconspng.com/uploads/trash-can-icon-3.png" width="30" alt="Trash Can Icons No Attribution" id='delete' onClick={deleting}/></a>
        </div>
      )}
    </div>)}
     

    </>
  )
}

root.render(
    <Shop />
)