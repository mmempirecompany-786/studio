
'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

export default function PaymentGatewayPage() {
  return (
    <>
      <PageHeader
        title="Payment Gateways"
        description="Manage payment integrations for your restaurant."
        backHref="/settings"
      />
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Connect Stripe</CardTitle>
            <CardDescription>
              Integrate with Stripe to accept online credit card payments.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="stripe-pk">Stripe Publishable Key</Label>
              <Input id="stripe-pk" placeholder="pk_test_..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stripe-sk">Stripe Secret Key</Label>
              <Input id="stripe-sk" type="password" placeholder="sk_test_••••••••••" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-stripe" defaultChecked />
              <Label htmlFor="enable-stripe">Enable Stripe Payments</Label>
            </div>
            <Button>Save Stripe Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Connect JazzCash</CardTitle>
            <CardDescription>
              Integrate with JazzCash for mobile wallet payments.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="jazzcash-merchant-id">Merchant ID</Label>
              <Input id="jazzcash-merchant-id" placeholder="Your JazzCash Merchant ID" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jazzcash-password">Password</Label>
              <Input id="jazzcash-password" type="password" placeholder="Your JazzCash Password" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-jazzcash" />
              <Label htmlFor="enable-jazzcash">Enable JazzCash Payments</Label>
            </div>
            <Button>Save JazzCash Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Connect EasyPaisa</CardTitle>
            <CardDescription>
              Integrate with EasyPaisa for mobile wallet payments.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="easypaisa-store-id">Store ID</Label>
              <Input id="easypaisa-store-id" placeholder="Your EasyPaisa Store ID" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="easypaisa-hash-key">Hash Key</Label>
              <Input id="easypaisa-hash-key" type="password" placeholder="Your EasyPaisa Hash Key" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-easypaisa" />
              <Label htmlFor="enable-easypaisa">Enable EasyPaisa Payments</Label>
            </div>
            <Button>Save EasyPaisa Settings</Button>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle>Bank Alfalah Integration</CardTitle>
            <CardDescription>
              Configure direct bank account payments.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="bank-account-number">Account Number</Label>
              <Input id="bank-account-number" placeholder="Your bank account number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bank-iban">IBAN</Label>
              <Input id="bank-iban" placeholder="Your International Bank Account Number" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="bank-branch-code">Branch Code</Label>
              <Input id="bank-branch-code" placeholder="Your bank branch code" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-bank" />
              <Label htmlFor="enable-bank">Enable Bank Payments</Label>
            </div>
            <Button>Save Bank Settings</Button>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Meezan Bank Integration</CardTitle>
            <CardDescription>
              Configure direct bank account payments with Meezan Bank.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="meezan-account-number">Account Number</Label>
              <Input id="meezan-account-number" placeholder="Your Meezan Bank account number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meezan-iban">IBAN</Label>
              <Input id="meezan-iban" placeholder="Your Meezan Bank IBAN" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="meezan-branch-code">Branch Code</Label>
              <Input id="meezan-branch-code" placeholder="Your Meezan Bank branch code" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-meezan" />
              <Label htmlFor="enable-meezan">Enable Meezan Bank Payments</Label>
            </div>
            <Button>Save Meezan Bank Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>ATM / Debit Card</CardTitle>
            <CardDescription>
              Configure ATM/Debit Card payments.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="atm-api-key">API Key</Label>
              <Input id="atm-api-key" placeholder="Your API Key" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="atm-secret-key">Secret Key</Label>
              <Input id="atm-secret-key" type="password" placeholder="Your Secret Key" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-atm" />
              <Label htmlFor="enable-atm">Enable ATM/Debit Card Payments</Label>
            </div>
            <Button>Save ATM Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Manual Payment</CardTitle>
            <CardDescription>
              Enable manual payment for cash on delivery or other offline payments.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-2">
              <Switch id="enable-manual" />
              <Label htmlFor="enable-manual">Enable Manual Payments</Label>
            </div>
            <Button>Save Manual Payment Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Crypto Payments</CardTitle>
            <CardDescription>
              Enable cryptocurrency payments for your restaurant.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="crypto-wallet-address">Wallet Address</Label>
              <Input id="crypto-wallet-address" placeholder="Your crypto wallet address" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-crypto" />
              <Label htmlFor="enable-crypto">Enable Crypto Payments</Label>
            </div>
            <Button>Save Crypto Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Connect SadaPay</CardTitle>
            <CardDescription>
              Integrate with SadaPay for modern digital payments.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="sadapay-api-key">API Key</Label>
              <Input id="sadapay-api-key" placeholder="Your SadaPay API Key" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sadapay-secret-key">Secret Key</Label>
              <Input id="sadapay-secret-key" type="password" placeholder="Your SadaPay Secret Key" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-sadapay" />
              <Label htmlFor="enable-sadapay">Enable SadaPay Payments</Label>
            </div>
            <Button>Save SadaPay Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Connect NayaPay</CardTitle>
            <CardDescription>
              Integrate with NayaPay for seamless wallet transactions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="nayapay-merchant-id">NayaPay Merchant ID</Label>
              <Input id="nayapay-merchant-id" placeholder="Your NayaPay Merchant ID" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nayapay-api-key">API Key</Label>
              <Input id="nayapay-api-key" type="password" placeholder="Your NayaPay API Key" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-nayapay" />
              <Label htmlFor="enable-nayapay">Enable NayaPay Payments</Label>
            </div>
            <Button>Save NayaPay Settings</Button>
          </CardContent>
        </Card>

      </div>
    </>
  );
}
