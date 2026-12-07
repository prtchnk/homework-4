type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

interface OrderTotals {
  subtotal: number;
  deliveryCost: number;
  urgencyCost: number;
  total: number;
}
