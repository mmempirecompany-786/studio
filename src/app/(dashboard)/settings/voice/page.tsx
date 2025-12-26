
'use client';

export const voices = [
    { value: 'algenib', label: 'Algenib (Female, Urdu/English)' },
    { value: 'achernar', label: 'Achernar (Female, English)' },
    { value: 'achird', label: 'Achird (Female, English)' },
    { value: 'algieba', label: 'Algieba (Male, English)' },
    { value: 'alnilam', label: 'Alnilam (Female, English)' },
    { value: 'aoede', label: 'Aoede (Female, English)' },
    { value: 'autonoe', label: 'Autonoe (Female, English)' },
    { value: 'callirrhoe', label: 'Callirrhoe (Female, English)' },
    { value: 'charon', label: 'Charon (Male, English)' },
    { value: 'despina', label: 'Despina (Female, English)' },
    { value: 'enceladus', label: 'Enceladus (Male, English)' },
    { value: 'erinome', label: 'Erinome (Female, English)' },
    { value: 'fenrir', label: 'Fenrir (Male, English)' },
    { value: 'gacrux', label: 'Gacrux (Male, English)' },
    { value: 'iapetus', label: 'Iapetus (Male, English)' },
    { value: 'kore', label: 'Kore (Female, English)' },
    { value: 'laomedeia', label: 'Laomedeia (Female, English)' },
    { value: 'leda', label: 'Leda (Female, English)' },
    { value: 'orus', label: 'Orus (Male, English)' },
    { value: 'puck', label: 'Puck (Male, English)' },
    { value: 'pulcherrima', label: 'Pulcherrima (Female, English)' },
    { value: 'rasalgethi', label: 'Rasalgethi (Male, English)' },
    { value: 'sadachbia', label: 'Sadachbia (Male, English)' },
    { value: 'sadaltager', label: 'Sadaltager (Male, English)' },
    { value: 'schedar', label: 'Schedar (Female, English)' },
    { value: 'sulafat', label: 'Sulafat (Male, English)' },
    { value: 'umbriel', label: 'Umbriel (Male, English)' },
    { value: 'vindemiatrix', label: 'Vindemiatrix (Female, English)' },
    { value: 'zephyr', label: 'Zephyr (Male, English)' },
    { value: 'zubenelgenubi', label: 'Zubenelgenubi (Male, English)' },
];

export const generalAlerts: { id: keyof typeof defaultSettings.general, label: string }[] = [
    { id: 'orderReady', label: 'Order Ready' },
    { id: 'orderServed', label: 'Order Served' },
    { id: 'orderComplete', label: 'Order Complete' },
    { id: 'stockSend', label: 'Stock Send' },
    { id: 'stockReceive', label: 'Stock Receive' },
    { id: 'demand', label: 'Demand' },
    { id: 'orderDelivery', label: 'Order Delivery' },
    { id: 'paymentPending', label: 'Payment Pending' },
];

type AlertConfig = {
    enabled: boolean;
    message: string;
}

export const defaultSettings = {
    voice: 'algenib',
    language: 'en-US',
    autoPlay: false,
    repeatDelay: 10, // in seconds
    overdueSeconds: 60,
    order: {
        newOrder: { enabled: true, message: 'New order, number {orderId}' },
        overdueOrder: { enabled: true, message: 'Warning: Order number {orderId} is overdue by {minutes} minutes.' },
    },
    general: {
        orderReady: { enabled: false, message: 'Order {orderId} is ready.' },
        orderServed: { enabled: false, message: 'Order {orderId} has been served.' },
        orderComplete: { enabled: false, message: 'Order {orderId} is complete.' },
        stockSend: { enabled: false, message: 'Stock has been sent.' },
        stockReceive: { enabled: false, message: 'Stock has been received.' },
        demand: { enabled: false, message: 'New demand received.' },
        orderDelivery: { enabled: false, message: 'Order {orderId} is out for delivery.' },
        paymentPending: { enabled: false, message: 'Payment for order {orderId} is pending.' },
    }
};

// This file is now only for exporting constants.
// The UI has been moved to src/app/(dashboard)/settings/general/page.tsx
export default function VoiceSettingsPage() {
    return null;
}
