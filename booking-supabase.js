const sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
window.submitGarsonieraBooking = async function({name,email,phone,guests,checkIn,checkOut}) {
 if(!name||!email||!checkIn||!checkOut||checkOut<=checkIn) throw new Error('Please complete the required details and select valid dates.');
 if(Number(guests)<1||Number(guests)>2) throw new Error('Maximum occupancy is 2 guests.');
 const {data:available,error:availabilityError}=await sb.rpc('is_stay_available',{p_check_in:checkIn,p_check_out:checkOut});
 if(availabilityError) throw availabilityError;
 if(!available) throw new Error('Those dates are not available. Please choose other dates.');
 const {error}=await sb.from('reservations').insert({guest_name:name,guest_email:email,guest_phone:phone||null,guests:Number(guests),check_in:checkIn,check_out:checkOut,nightly_rate:40,status:'pending',source:'direct',payment_method:'cash_on_arrival',payment_status:'unpaid',amount_paid:0});
 if(error) throw error;
};
