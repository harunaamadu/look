'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '../shared/Logo'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { FOOTER_LINKS, SOCIAL_LINKS, CONTACT_INFO } from '@/lib/constants/site'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              LOOK is your destination for curated premium fashion. We bring together 
              the best designers and timeless pieces for the modern wardrobe.
            </p>
            <div className="mt-6 space-y-3">
              {CONTACT_INFO.map((info) => (
                <div key={info.label} className="flex items-center text-sm text-muted-foreground">
                  <info.icon className="mr-3 h-4 w-4" />
                  <span>{info.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Shop</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Support</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Stay Updated</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Subscribe to our newsletter for exclusive offers and style tips.
            </p>
            <form className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-background"
              />
              <Button type="submit" className="w-full">
                Subscribe
              </Button>
            </form>

            {/* Social Links */}
            <div className="mt-6">
              <h4 className="mb-3 text-sm font-semibold">Follow Us</h4>
              <div className="flex space-x-3">
                {SOCIAL_LINKS.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border bg-background transition-colors hover:bg-accent"
                  >
                    <social.icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center text-sm text-muted-foreground md:text-left">
              © {currentYear} LOOK Fashion. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link
                href="/privacy"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Terms of Service
              </Link>
              <Link
                href="/sitemap"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Sitemap
              </Link>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mt-6 flex justify-center">
            <div className="flex items-center space-x-4">
              <div className="h-8 w-12 rounded border bg-white p-1.5">
                {/* Visa */}
                <div className="h-full w-full bg-gradient-to-r from-blue-900 to-blue-600" />
              </div>
              <div className="h-8 w-12 rounded border bg-white p-1.5">
                {/* Mastercard */}
                <div className="h-full w-full bg-gradient-to-r from-red-600 to-yellow-500" />
              </div>
              <div className="h-8 w-12 rounded border bg-white p-1.5">
                {/* PayPal */}
                <div className="h-full w-full bg-gradient-to-r from-blue-500 to-blue-300" />
              </div>
              <div className="h-8 w-12 rounded border bg-white p-1.5">
                {/* Apple Pay */}
                <div className="h-full w-full bg-black" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}