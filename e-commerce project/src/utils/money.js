export function formatMoney(amountCents){
       return `$${(amountCents / 100).toFixed(2)}`
}



// useEffect(() => {
//        const fetchCheckoutData = async () => {
//          let response = await axios.get(
//            '/api/delivery-options?expand=estimatedDeliveryTime'
//          );
//          setDeliveryOptions(response.data);
   
//          response = await axios.get("/api/payment-summary");
//          setPaymentSummary(response.data);
//        };