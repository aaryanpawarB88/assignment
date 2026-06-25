import { useState } from "react"

const ProductPrice = () => {
    const[quantity, setQuantity]=useState(0)
    const ProductName="Laptop"
    const Price=50000
    const totalAmount=quantity*Price
    const handleDecrement = ()=>{
        if(quantity>0){
            setQuantity(pr => pr-1)
        }
    }



    return (
    <>
    <h1 className="text-center bg-warning text-white p-3 rounded">Product Info</h1>
    <div className="container">
    <div>Product Laptop</div>
    <h2>Price : ₹50000</h2>
    <button className='btn btn-success me-2'
    onClick={handleDecrement}>-</button>
    {quantity}
    <button className='btn btn-success m-2'
    onClick={()=>setQuantity(prev => prev+1)}>+</button>
    <p>Total Price:{totalAmount}</p>
    </div>
    </>
  )
}

export default ProductPrice
