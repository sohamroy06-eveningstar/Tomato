import React, { useContext } from 'react'
import'./Placeorder.css'
import { StoreContext } from '../../context/StoreContext'

function Placeorder() {


const {getTotalCartAmount} = useContext(StoreContext)

  return (
   <form className='place-order' >
    <div className="place-order-left">
      <p className="title">Delivery Information</p>
      <div className="multi-fleids">
        <input type="" placeholder='First Name' />
        <input type="" placeholder='Last Name' />
      </div>
      <input type="email" placeholder='Email address'/>
      <input type="text" placeholder='street'/>
       <div className="multi-fleids">
        <input type="" placeholder='City' />
        <input type="" placeholder='State' />
      </div>
       <div className="multi-fleids">
        <input type="" placeholder='Zip code' />
        <input type="" placeholder='Country' />
      </div>
      <input type="text" placeholder='phone'/>

    </div>
    <div className="place-order-right">
        <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
             <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
            </div>
          </div>
          <button >PROCEED TO PAYMENT</button>
        </div>
        </div>

    </div>

   </form>
  )
}

export default Placeorder
