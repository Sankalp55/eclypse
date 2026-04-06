import { supabase } from '../lib/supabase';

export async function createOrder({ userId, items, subtotal, shipping, tax, total, shippingInfo }) {
  // Create the order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: userId,
      subtotal,
      shipping,
      tax,
      total,
      status: 'confirmed',
      shipping_name: `${shippingInfo.firstName} ${shippingInfo.lastName}`,
      shipping_email: shippingInfo.email,
      shipping_address: shippingInfo.address,
      shipping_city: shippingInfo.city,
      shipping_state: shippingInfo.state,
      shipping_zip: shippingInfo.zip,
      shipping_country: shippingInfo.country,
    })
    .select()
    .single();

  if (orderError) return { error: orderError.message };

  // Create order items
  const orderItems = items.map(item => ({
    order_id: order.id,
    product_id: item.id,
    product_name: item.name,
    product_image: item.image,
    price: item.price,
    quantity: item.quantity,
  }));

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems);

  if (itemsError) return { error: itemsError.message };

  return { order };
}
