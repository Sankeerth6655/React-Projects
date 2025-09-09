import products from './products.json'
import { useState } from 'react';
import './Cart.css'
function Cart(){
    let [prods,setProds]=useState(products.products)
    let [noOfItems,setNoOfItems]=useState(Array(prods.length).fill(0))
    let noofCartItems =noOfItems.reduce((sum,curr)=>sum+curr,0)
    let grandTotal =noOfItems.reduce((total,data,index)=>total+data*prods[index].price)
    
    function addToCart(index){
        let updated=[...noOfItems]
        updated[index]+=1;
        setNoOfItems(updated)
    }
    function deleteCartItems(index){
        let updated=[...noOfItems]
        updated[index]-=1
        setNoOfItems(updated)
    }
    return(
        <>
            
        
            <div id='main'>
                <div id="items">
                    {
                        prods.map((data,index)=>{
                            return (
                            <div id="item" key={index}>
                                <img src={data.thumbnail} alt="" height='150px' width='150px'/>
                                <p>{data.title}</p>
                                <p>${data.price}</p>
                                {
                                    noOfItems[index]===0?<button onClick={()=>{addToCart(index)}}>Add to cart</button>:<span><button onClick={()=>{deleteCartItems(index)}}>-</button>{noOfItems[index]}<button onClick={()=>{addToCart(index)}}>+</button></span>
                                }
                                
                            </div>
                            )
                        })
                    }
                </div>
                <div id="cartTable">
                    <h1>Cart: {noofCartItems}</h1>
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                noOfItems.map((data,index)=>({data,index})).filter(items=>items.data>0).map((items)=>{
                                    return (
                                        <tr>
                                        <td>{prods[items.index].title}</td>
                                        <td><span><button onClick={()=>{deleteCartItems(items.index)}}>-</button>{noOfItems[items.index]}<button onClick={()=>{addToCart(items.index)}}>+</button></span></td>
                                        <td>{prods[items.index].price}</td>
                                        <td>{prods[items.index].price * items.data}</td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                        <tfoot>
                            <tr style={{textAlign:'right'}}>
                                <td colSpan='4'><b>Grand Total: {grandTotal} </b></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </>
    )
}
export default Cart;