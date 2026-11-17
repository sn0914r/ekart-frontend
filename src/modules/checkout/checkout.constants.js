import { QrCode, CreditCard, Building2, Wallet } from "lucide-react";

export const ADDRESS_STORAGE_KEY = "address-sn0914r";

export const ORDERS = "orders";

export const RZP_METHOD_MAP = {
  upi: "upi",
  card: "card",
  netbanking: "netbanking",
  wallet: "wallet",
};

export const PAYMENT_METHODS = [
  {
    id: "upi",
    name: "UPI",
    description: "Pay using any UPI app",
    icon: QrCode,
  },
  {
    id: "card",
    name: "Credit / Debit Card",
    description: "Pay using Visa, MasterCard, RuPay, etc.",
    icon: CreditCard,
  },
  {
    id: "netbanking",
    name: "Net Banking",
    description: "Pay using your bank account",
    icon: Building2,
  },
  {
    id: "wallet",
    name: "Wallets",
    description: "Pay using digital wallets",
    icon: Wallet,
  },
];
