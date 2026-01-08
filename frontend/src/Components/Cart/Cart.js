import { Button, Grid } from "@mui/material";
import { useDispatch, useSelector } from "react-redux"
import "../styles.css"
import { CartItem } from "./CartItem";
import Table from '@mui/material/Table';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import EmptyCart from "./EmptyCart";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_ENDPOINTS } from "../../config/api";


export const Cart = () => {
    const navigator = useNavigate();
    var sum = 0;
    var discount = 0;
    var amount = 0;


    const cartItems = useSelector(state => state.cart);
    
    for(var i = 0 ; i<cartItems.length ;i++){
        const itemQuantity = cartItems[i].quantity || 1;
        sum = sum + (cartItems[i].price.mrp * itemQuantity);
        discount = discount + ((cartItems[i].price.mrp - cartItems[i].price.cost) * itemQuantity);
    }
    amount = sum-discount;

    
  async function placeOrder(){

    if(!localStorage.getItem("userName")){
        navigator("/login")
        return;
    }

    if(cartItems.length === 0){
        alert("Your cart is empty!");
        return;
    }

    try{
        const config = {
            headers:{
                "content-type":"application/json",
            },
        }

        // Get Razorpay key
        const { data: { key } } = await axios.get(API_ENDPOINTS.GET_KEY);

        // Create Razorpay order for cart
        const orderData = {
            cartItems: cartItems,
            username: localStorage.getItem("userName")
        };

        const { data } = await axios.post(API_ENDPOINTS.CREATE_CART_ORDER, orderData, config);
        const order = data.order;

        // Calculate total amount for display
        let totalAmount = 0;
        cartItems.forEach(item => {
            totalAmount += item.price.cost * (item.quantity || 1);
        });

        var options = {
            "key": key,
            "amount": order.amount,
            "currency": "INR",
            "name": "Flipkart Clone",
            "description": `Payment for ${cartItems.length} item(s)`,
            "order_id": order.id,
            "handler": async function (response) {
                const config = {
                    headers: {
                        "content-type": "application/json"
                    }
                }
                const razorpay_payment_id = response.razorpay_payment_id;
                const razorpay_order_id = response.razorpay_order_id;
                const razorpay_signature = response.razorpay_signature;
                
                try {
                    await axios.post(API_ENDPOINTS.PAYMENT_VERIFICATION, {
                        razorpay_order_id,
                        razorpay_payment_id,
                        razorpay_signature,
                        cartItems: cartItems,
                        userName: localStorage.getItem("userName"),
                    }, config);
                    
                    navigator("/orders");
                    window.location.reload();
                } catch (e) {
                    console.log("Payment verification error:", e);
                    alert("Payment verification failed. Please contact support.");
                }
            },
            "prefill": {
                "name": localStorage.getItem("firstName") || "Customer",
                "email": "",
                "contact": ""
            },
            "theme": {
                "color": "#2874F0"
            }
        };

        const razor = new window.Razorpay(options);
        razor.on('payment.failed', function (response) {
            alert("Payment failed. Please try again.");
            console.log("Payment failed:", response);
        });
        razor.open();
    }
    catch(e){
        console.log(`error ${e}`);
        alert("Error processing payment. Please try again.");
    }
    }
   
  
    return (
        <>

            {
                cartItems.length ?
                    <Grid container className="cart-container">
                        <Grid item lg={9} md={9} sm={12} xs={12}>

                            <div className="cart-header">
                                <h3>My Cart ({cartItems.length})</h3>
                            </div>

                            <div className="carts-item-container">


                                {cartItems.map(item => {
                                    return <CartItem item={item} key={Math.random()} />
                                })}


                            </div>

                            <div className="place-order-container" >
                                <Button 
                                 
                                 onClick={placeOrder}

                                style={{
                                    textTransform:"capitalize"
                                }} disableElevation variant="contained">Place Order</Button>
                            </div>

                        </Grid >

                        <Grid item lg={3} md={3} sm={12} xs={12}>
                            <div className="bill-container" style={{textAlign:"left"}}>

                                <Table>
                                    <TableHead >
                                        <p> PRICE DETAILS</p>
                                    </TableHead>
                                    

                                    <TableRow >
                                        <TableCell>
                                            Price ({cartItems.length} item)
                                        </TableCell>
                                        <TableCell>
                                        &#8377;{sum}
                                        </TableCell>
                                    </TableRow>

                                    <TableRow>
                                        <TableCell>
                                            Discount
                                        </TableCell>
                                        <TableCell style={{color:"green",fontWeight:"500"}}>
                                            - &#8377;{discount}
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>
                                                    Delivery Charges
                                        </TableCell>
                                        <TableCell style={{color:"green",fontWeight:"500"   }}>
                                            FREE
                                        </TableCell>
                                    </TableRow>
                                    <TableRow >
                                        <TableCell style={{color:"black",fontWeight:"bolder",fontSize:"16px"}}>
                                           Total Amount
                                        </TableCell>
                                        <TableCell  style={{color:"black",fontWeight:"bolder",fontSize:"16px"}}>
                                        &#8377;{amount}
                                        </TableCell>
                                    </TableRow>


                                </Table>
                                <p style={{color:"green",fontFamily:"inter",fontWeight:"500"}}>You will save {discount} on this order</p>
                            
                                <Button onClick={placeOrder} style={{margin:"15px 0px"}} disableElevation variant="contained">Place Order</Button>

                            </div>
                          
                           
                        </Grid>



                    </Grid>
                    :
                <EmptyCart />

            }
        </>
    )

}

