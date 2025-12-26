// Add to cart //
export const addtocart = (product)=>
{
    return{
        type:"ADDITEM",
        payload:product
    }
}
export const Delcart = (product)=>
{
    return{
        type:"DELITEM",
        payload:product
    }
}